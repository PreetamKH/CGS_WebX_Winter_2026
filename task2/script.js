console.log("Hello from JavaScript")
const me = {
    name: "Preetam Hiremani",
    college: "IIT Kharagpur",
    branch: "Industrial and Systems Engineering.",
    skills: ["HTML", "CSS", "JavaScript"]
};
function intro(person) {
    return `${person.name} is a student of ${person.college} and studies ${person.branch}.`; 
}
console.log(intro(me));
for(const skill of me.skills) {
    console.log(skill);
}
const learning = me.skills.map((skill) => `${skill} (learning)`);
console.log(learning);
