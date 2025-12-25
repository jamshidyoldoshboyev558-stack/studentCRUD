const fs = require("fs");
const path = require("path");
// console.log(__dirname);
// console.log(__filename);
// console.log(path.parse(__dirname));
// console.log(path.join(__dirname, "Data", "Data"));

// Papka yaratish
// fs.mkdir(path.join(__dirname, "papka"),(err)=>{
//     if (err) throw err
//     console.log("Papka yaratildi");
// })


// fayl yaratish 
// let data = "Bu matn NodeJSda yozildi"
// fs.appendFile(path.join(__dirname, "papka", "example.txt"), data, (err)=>{
//     if (err) throw err
//     console.log("Fayl yaratildi");
// }); 

// })
//fayilga malumot qoshish
// fs.appendFile(path.join(__dirname, "papka", "example.txt"), "\nSalom Dunyo", (err)=>{
//     if (err) throw err
//     console.log("Faylga malumot qoshildi");
// })

//fayldan malumot o'qish
// fs.readFile(path.join(__dirname, "papka", "example.txt"),  "utf-8", (err, data)=>{
//     if (err) throw err
//     console.log(data);
// })

let student = {
    name: "Behzod",
    email:"example@gmail.com",
    password:"12345678"

}
let jsonData = JSON.stringify(student);

fs.writeFile(path.join(__dirname, "DATA", "data.json"), jsonData,
(err)=>{
    if (err) throw err
    console.log("Fayl yaratildi va ma'lumot yozildi");
});


fs.rename(path.join(__dirname, "Papka", "example.txt"),
         path.join(__dirname, "Papka", "namuna.txt"),
            (err)=>{
                if (err) throw err;
                console.log("Fayl nomi o'zgardi");
            });
