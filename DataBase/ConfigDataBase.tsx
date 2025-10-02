import * as SQLite from 'expo-sqlite';



async function openDatabase() {
    try {
        const db = await SQLite.openDatabaseAsync('Banco');
        console.log("Banco de dados aberto com sucesso")
        return db
    } catch (error) {
        console.log("Erro ao abrir o banco de dados:", error)
    }
}

export {openDatabase}