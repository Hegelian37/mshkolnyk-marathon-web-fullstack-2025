class Timer {
    constructor(title, delay, stopCount) {
        this.title = title;
        this.delay = delay;
        this.stopCount = stopCount;
    }

    start() {
        console.log(`Timer ${this.title} started (delay=${this.delay}, stopCount=${this.stopCount})`);
    }

    tick() {
        let cycle = 0;
        const interval = setInterval(() => {
            if (cycle < this.stopCount) {
                console.log(`Timer ${this.title} Tick! | cycles left ${this.stopCount - 1 - cycle}`);
                cycle++;
            }
            else {
                clearInterval(interval);
                this.stop();
            }
        }, this.delay);
    }

    stop() {
        console.log(`Timer ${this.title} stopped`);
    }
}

function runTimer(id, delay, stopCount) {
    const timer = new Timer(id, delay, stopCount);
    timer.start();
    timer.tick();
}
