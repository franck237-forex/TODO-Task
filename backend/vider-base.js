require('dotenv').config();
const mongoose = require('mongoose');

(async () => {
    const uri = process.env.MONGO_URI;
    try {
        await mongoose.connect(uri);
        console.log('Connecte a MongoDB');
        const cols = await mongoose.connection.db.listCollections().toArray();
        console.log('Collections :', cols.map(c => c.name).join(', '));
        for (const c of cols) {
            await mongoose.connection.db.collection(c.name).deleteMany({});
            console.log('  collection ' + c.name + ' videe');
        }
        console.log('Base videe a zero - pret a recommencer');
    } catch (e) {
        console.error('Erreur :', e.message);
    } finally {
        mongoose.disconnect();
    }
})();