const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://azzbk02_db_user:abdukhamidov022@cluster0.wtlox6u.mongodb.net/";

mongodb.connect(connectionString, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}, (err, client) => {
    if (err) console.log("Error on conection to MongoDB");
    else {
        console.log("MongoDB connected successfully");
        module.exports = client;

        const app = require("./app");
        const server = http.createServer(app);
        let PORT = 3000;
        server.listen(PORT, function () {
            console.log(`Server is running succesfully on port ${PORT}, http://localhost:${PORT}`);
        });

    }
});

