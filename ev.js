const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())

app.use(express.json())

mongoose.connect("mongodb://irfanmhdm:irfanmhdm@ac-se39fxg-shard-00-00.1l1lwd0.mongodb.net:27017,ac-se39fxg-shard-00-01.1l1lwd0.mongodb.net:27017,ac-se39fxg-shard-00-02.1l1lwd0.mongodb.net:27017/?ssl=true&replicaSet=atlas-ly15db-shard-0&authSource=admin&appName=Cluster0")
    .then(() => {

        console.log("Mongo Connected")


    }).catch((error) => {
        console.log(error)
    })

const Ev = mongoose.model("Ev", new mongoose.Schema(

    {
    booking_id: String,
    owner_name: String,
    email: String,
    phone: String,
    vehicle_registration_number: String,
    vehicle_brand: String,
    vehicle_model: String,
    battery_capacity: String,
    connector_type: String,
    charging_date: String,
    time_slot: String,
    estimated_units: String,
    charging_bay_number: String
    }
))

app.post("/add_ev", async (req, res) => {

    await Ev.create(req.body)
    res.json({ "status": "success" })


})

app.post("/view_ev", async (req, res) => {

    const ev = await Ev.find()
    res.json(ev)
})

app.listen(3000, () => {

    console.log("Server Started")
})