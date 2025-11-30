// SELECT * FROM autores;
const getAll = () => {
    return db.query('SELECT * FROM autores');
}

// insert into autores (nombre, email, imagen)

module.exports = { 
    getAll: getAll
};



