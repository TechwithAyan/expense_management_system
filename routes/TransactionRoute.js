const express = require('express');
const router = express.Router();
const transactionCtrl = require('../controllers/TransactionCtrl');
const verifyToken = require('../middlewares/authMiddleware'); // Updated path

router.post('/add', verifyToken, transactionCtrl.addTransaction);
router.post('/edit-transaction', verifyToken, transactionCtrl.editTransaction);
router.get('/all', verifyToken, transactionCtrl.getAllTransactions);
router.post('/delete-transaction', verifyToken, transactionCtrl.deleteTransaction);

module.exports = router;