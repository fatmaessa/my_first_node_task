const data = require("./data")
const { type } = require("os")
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const { describe, demandOption } = require("yargs");

yargs(hideBin(process.argv)).command(
    {
        command : "add",
        describe :"to add a new person",
        builder:{
            fname :{
                describe : "the first name of the person",
                demandOption: true,
                type:"string"
            },
            lname :{
                describe:"the last name of the user",
                demandOption : true,
                type:"string"
            },
            
        },
        handler:(x)=>{
data.addPerson(x.fname,x.lname ,x.city , x.age , x.id)
        }
    }
).parse()

yargs(hideBin(process.argv)).command({
    command:"read",
    describe:"read the persons file",
    builder :{
        id:{
            describe:"id of the person",
            demandOption : true,
            type :"string"

        }
    },
    handler:(x)=>{
data.readData(x.id)
    }
}).parse()


yargs(hideBin(process.argv)).command({
    command:"readAll",
    describe:"read all the persons file",
    
    handler:(x)=>{
console.log(data.readAllData())
    }
}).parse()

yargs(hideBin(process.argv)).command({
    command:"delete",
    describe:"delete a person",
    builder:{
        id:{
            describe : "id of deleted person",
            demandOption : true,
            type :"string"
        }
    },
    
    handler:(x)=>{
data.deleteOne(x.id)
    }
}).parse()

yargs(hideBin(process.argv)).command({
    command:"deleteAll",
    describe:"delete all persons",
    handler:(x)=>{
data.deleteAll()
    }
}).parse()


yargs(hideBin(process.argv)).command({
    command:"listAll",
    describe:"list all persons",
    handler:(x)=>{
data.listData()
    }
}).parse()
