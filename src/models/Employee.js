export default class Employee {
  constructor({ id, firstName, lastName, experience, age, address }) {
    this.id = id;
    this.firstName = (firstName || "").trim();
    this.lastName = (lastName || "").trim();
    this.experience = Number(experience) || 0;
    this.age = Number(age) || 0;
    this.address = (address || "").trim();
  }
}
