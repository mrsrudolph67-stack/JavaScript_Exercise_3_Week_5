// TODO: Create a global variable called globalCount

console.log ("Global Variable")

let globalCount = "365"


// TODO: Create a function that demonstrates local scope

function demonstrateLocalScope() {
    let localCount = 25

    console.log ("Global Count: ", globalCount)
    console.log ("Local Count: ", localCount)
}

demonstrateLocalScope()

// TODO: Create a function that tries to modify both variables

function modifyBothCounts (){
    globalCount = globalCount - 30
    
    let localCount = 29
    localCount = localCount + 2

    console.log ("Modified Global Count: " + globalCount)
    console.log ("Modified Local Count: " + localCount)
}

modifyBothCounts()

// TODO: Create a Student constructor function

function Student(name, age, course){
    this.name = name,
    this.age = age,
    this.course = course
}

// TODO: Create several student instances

const unknown = new Student ("Sally", 22, "Frontend Web Development")
const unknown_1 = new Student ("Johnathan", 23, "Backend Web Development")
const unknown_2 = new Student ("Cornelius Bonaparte I", 350, "C++ and Object Orientated Programming")

console.log("Student instance 1: ", unknown)
console.log("Student instance 2: ", unknown_1)
console.log("Student instance 3: ", unknown_2)

// TODO: Create an object literal with nested properties

const academy = {
    name: "Life Choices Academy",
    location: {
        city: "Cape Town",
        province: "Western Cape",
        country: "South Africa"
    },
    modules: {
        module1: "Foundation Module",
        module2: "Front-End Web Development",
        module3: "Backend Web Development"
    }
}

console.log("Academy: ", academy)
console.log("Situated: ", academy.location.province)
console.log("Current Course: ", academy.modules.module2)