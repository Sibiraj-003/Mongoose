const mongoose = require('mongoose');
mongoose.connect("mongodb://localhost:27017/testdb")

.then(async() => {
    const person = mongoose.model("person", {name: String, age: Number});

    await person.create({name: "Srikan", age: 20});
    await person.create({name: "SibiRaj", age: 19});
    await person.create({name: "DharshiniJ", age: 19});
    await person.create({name: "Sidharth", age: 12});
    console.log("Four Person inserted");
    //Read
    const allpeople = await person.find();
    console.log("All People:", allpeople);
    //Upadte
    await person.updateOne({name:"Ragul"}, {age:30});
    console.log("Ragul age updated to 30.");
    //Delete
    await person.deleteOne({name:"Srikan"});
    console.log("Srikan has been deleted");
    //Youngest One Sort
    const Firstperson=await person.find().sort({name:1}).limit(1);
    console.log(Firstperson);
    await mongoose.disconnect();
})
.catch(err => console.error(err));