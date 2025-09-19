class HouseBlueprint {
    constructor() {
        this._averageBuildSpeed = 0.5;
    }

    getDaysToBuild() {
        return this.size / this._averageBuildSpeed;
    }
}

class HouseBuilder extends HouseBlueprint {
    constructor(address, description, owner, size, roomCount) {
        super();
        this.address = address;
        this.description = description;
        this.owner = owner;
        this.size = size;
        this.roomCount = roomCount;
        this.date = new Date();
    }
}
