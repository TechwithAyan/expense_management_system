const TransactionModel = require("../models/TransactionModel");
const moment = require("moment");

const addTransaction = async (req, res) => {
  try {
    const { amount, type, category, date, reference, description } = req.body;
    const userid = req.user.id;

    if (!amount || !type || !category || !date) {
      return res.status(400).json({
        success: false,
        message: "Required fields: amount, type, category, date"
      });
    }

    const numericAmount = Number(amount);
    if (isNaN(numericAmount)) {
      return res.status(400).json({ 
        success: false, 
        message: "Amount must be a valid number" 
      });
    }

    const newTransaction = await TransactionModel.create({
      userid,
      amount: numericAmount,
      type: type.toLowerCase(),
      category: category.toLowerCase(),
      date: new Date(date),
      reference: reference || "",
      description: description || ""
    });

    res.status(201).json({
      success: true,
      data: newTransaction
    });
  } catch (error) {
    console.error("Add Transaction Error:", error);
    res.status(500).json({
      success: false,
      error: "Server error while creating transaction"
    });
  }
};

const editTransaction = async (req, res) => {
  try {
    const { transactionId, ...updates } = req.body;
    const userid = req.user.id;

    delete updates.userid;

    if (!transactionId) {
      return res.status(400).json({
        success: false,
        message: "Transaction ID is required"
      });
    }

    const existingTransaction = await TransactionModel.findById(transactionId);
    if (!existingTransaction || existingTransaction.userid.toString() !== userid) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized to edit this transaction"
      });
    }

    const updatedTransaction = await TransactionModel.findByIdAndUpdate(
      transactionId,
      updates,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: updatedTransaction
    });
  } catch (error) {
    console.error("Edit Transaction Error:", error);
    res.status(500).json({
      success: false,
      error: "Server error while updating transaction"
    });
  }
};

const getAllTransactions = async (req, res) => {
  try {
    const { frequency, startDate, endDate, type } = req.query;
    const userid = req.user.id;

    const filter = { userid };

    if (frequency === "7") {
      filter.date = { 
        $gte: moment().subtract(7, 'days').startOf('day').toDate(),
        $lte: moment().endOf('day').toDate()
      };
    } else if (frequency === "30") {
      filter.date = { 
        $gte: moment().subtract(30, 'days').startOf('day').toDate(),
        $lte: moment().endOf('day').toDate()
      };
    } else if (frequency === "365") {
      filter.date = { 
        $gte: moment().subtract(365, 'days').startOf('day').toDate(),
        $lte: moment().endOf('day').toDate()
      };
    } else if (frequency === "custom" && startDate && endDate) {
      filter.date = {
        $gte: moment(startDate).startOf('day').toDate(),
        $lte: moment(endDate).endOf('day').toDate()
      };
    }

    if (type && type !== "all") {
      filter.type = type.toLowerCase();
    }

    const transactions = await TransactionModel.find(filter)
      .sort({ date: -1 })
      .lean();

    res.status(200).json({
      success: true,
      data: transactions
    });
  } catch (error) {
    console.error("Get Transactions Error:", error);
    res.status(500).json({
      success: false,
      error: "Server error while fetching transactions"
    });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const { transactionId } = req.body;
    const userid = req.user.id;

    if (!transactionId) {
      return res.status(400).json({
        success: false,
        message: "Transaction ID is required"
      });
    }

    const transaction = await TransactionModel.findById(transactionId);
    if (!transaction || transaction.userid.toString() !== userid) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized to delete this transaction"
      });
    }

    await TransactionModel.findByIdAndDelete(transactionId);

    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully"
    });
  } catch (error) {
    console.error("Delete Transaction Error:", error);
    res.status(500).json({
      success: false,
      error: "Server error while deleting transaction"
    });
  }
};

module.exports = { 
  addTransaction, 
  editTransaction, 
  getAllTransactions,
  deleteTransaction 
};