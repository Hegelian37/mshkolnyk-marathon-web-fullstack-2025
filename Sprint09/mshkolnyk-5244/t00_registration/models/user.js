const Model = require('../model.js');

class User extends Model {
    static tableName = 'users';
    static uniqueFields = ['login', 'email'];

    constructor({ id = null, login = null, password = null, full_name = null, email = null } = {}) {
        super({ id, login, password, full_name, email });
    }
}

module.exports = User;
