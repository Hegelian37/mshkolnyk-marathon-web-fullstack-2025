function calculateTime() {
    const startDate = new Date('1939-01-01');
    const now = new Date();

    const msInDay = 24 * 60 * 60 * 1000;
    const totalDays = Math.floor((now - startDate) / msInDay);

    const quantumDays = Math.floor(totalDays / 7);

    const years = Math.floor(quantumDays / 365);
    const months = Math.floor((quantumDays % 365) / 30);
    const days = (quantumDays % 365) % 30;

    return [years, months, days];
}

module.exports = { calculateTime };
