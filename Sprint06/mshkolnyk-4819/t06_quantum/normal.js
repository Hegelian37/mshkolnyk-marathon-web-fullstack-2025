function calculateTime() {
    const startDate = new Date('1939-01-01');
    const now = new Date();

    const years = now.getFullYear() - startDate.getFullYear();
    const months = now.getMonth() - startDate.getMonth();
    const days = now.getDate() - startDate.getDate();

    let adjustedYears = years;
    let adjustedMonths = months;
    let adjustedDays = days;

    if (adjustedDays < 0) {
        adjustedMonths -= 1;
        adjustedDays += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }

    if (adjustedMonths < 0) {
        adjustedYears -= 1;
        adjustedMonths += 12;
    }

    return {
        years: () => adjustedYears,
        months: () => adjustedMonths,
        days: () => adjustedDays,
    };
}

module.exports = { calculateTime };
