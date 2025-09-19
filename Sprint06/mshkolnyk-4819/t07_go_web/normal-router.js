const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    const startDate = new Date('1939-01-01');
    const now = new Date();

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
        months -= 1;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years -= 1;
        months += 12;
    }

    res.render('normal', { years, months, days });
});

module.exports = router;
