const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/api/universidades", async (req, res) => {

    const nombre = req.query.nombre || "";

    try {

        const respuesta = await axios.get(
            "http://universities.hipolabs.com/search",
            {
                params: {
                    country: "Peru",
                    name: nombre
                }
            }
        );      

        res.json(respuesta.data);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al obtener universidades"
        });

    }

});

app.listen(3001, () => {
    console.log("Servidor en http://localhost:3001");
});