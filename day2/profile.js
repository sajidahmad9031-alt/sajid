const profile = {
  name: "sajidd",
  age: 21,
  skills: ["HTML", "CSS", "Python"],
  address: {
    city: "Pune",
    pin: "411001",
  },
  summary() {
    return `${this.name} (${this.age}) from ${this.address.city} - ${this.skills.join(", ")}`;
  },
};

console.log(profile.summary());