const fs = require("fs");
const { json } = require("stream/consumers");
//add
const addPerson = (fname,lname,city,age,id) => {
  const allData = loadData();
const duplicatedData = allData.filter((obj)=>{
return obj.id===id
})

if(duplicatedData.length == 0){
allData.push({
   id:id ,
   fname:fname,
   lname:lname,
   city:city,
   age:age
  })

  saveData(allData)
}else{
    console.log("ERROR DUPLICATED DATA")
}
  
};
//load
const loadData = () => {
  try {
    const dataJson = fs.readFileSync("allData.json").toString();
    return JSON.parse(dataJson);
  } catch {
    return [];
  }
};
//save
const saveData = (Data)=>{
    const dataToSave = JSON.stringify(Data)
    fs.writeFileSync("allData.json",dataToSave)
}
//read by id 
const readData = (id)=>{
const allData = loadData()

const personNeeded = allData.find((obj)=>{
    return obj.id == id
})

if(personNeeded){
    console.log(personNeeded)
}else{
    console.log("PERSON WITH THIS ID NOT FOUND")
}
}
//read all
const readAllData =()=>{
    const allData = loadData()
    return allData
}

//delete

const deleteOne = (id)=>{
const allData = loadData()
const DataToKeep = allData.filter((obj)=>{
return obj.id != id
})

saveData(DataToKeep)
}

//delete all
const deleteAll = ()=>{
    saveData([])
}

//list all data

const listData = ()=>{
    const allData = loadData()
    allData.forEach(element => {
        console.log(`fullName : ${element.fname} ${element.lname} city: ${element.city}`);

    });
}

module.exports={
    addPerson,
    readData,
    readAllData,
    deleteOne,
    deleteAll,
    listData
}