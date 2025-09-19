const Model = require('../model.js');

class Hero extends Model {
    static tableName = 'heroes';
    static uniqueFields = ['name']; // name is unique, for duplicate checks

    constructor({ id = null, name = null, description = null, class_role = null } = {}) {
        super({ id, name, description, class_role });
    }
}

module.exports = Hero;
