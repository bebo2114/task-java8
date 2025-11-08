const employees = [
  { id: 1, name: "Ahmed", department: "Sales", salary: 8500, experience: 5, performance: 4.7, isActive: true },
  { id: 2, name: "Sara", department: "Marketing", salary: 9200, experience: 3, performance: 4.1, isActive: false },
  { id: 3, name: "Omar", department: "IT", salary: 12500, experience: 6, performance: 4.8, isActive: true },
  { id: 4, name: "Laila", department: "Sales", salary: 7800, experience: 2, performance: 3.9, isActive: true },
  { id: 5, name: "Mostafa", department: "IT", salary: 14000, experience: 8, performance: 4.9, isActive: true },
  { id: 6, name: "Heba", department: "HR", salary: 6900, experience: 4, performance: 4.3, isActive: false },
  { id: 7, name: "Khaled", department: "Marketing", salary: 10200, experience: 7, performance: 4.6, isActive: true },
  { id: 8, name: "Mona", department: "HR", salary: 8000, experience: 5, performance: 4.5, isActive: true },
];

// 1. الموظفين النشيطين
const activeEmployees = employees.filter(emp => emp.isActive === true);
// 2. الموظفين النشيطين وأداء >= 4.5
const performanceActiveEmployees = employees.filter(emp => emp.performance >= 4.5 && emp.isActive === true);
// 3. متوسط الرواتب
const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
const avgSalary = totalSalary / employees.length;
// 4. أسماء + قسم + مرتب جديد بعد 10% زيادة
const updatedSalaries = employees.map(emp => ({
    name: emp.name,
    department: emp.department,
    newSalary: emp.salary * 1.10}));
// 5. الموظف الأعلى أداءً في الشركة
const maxPerformance = Math.max(...employees.map(emp => emp.performance));
const highestPerformer = employees.find(emp => emp.performance === maxPerformance);

function printResults(text, result) {
    console.log(text);
    if (Array.isArray(result)) {
        result.forEach(emp => {
            if (emp.newSalary !== undefined) {
                console.log(`${emp.name}  ${emp.department}  ${emp.newSalary}`);
            } else {
                console.log(`${emp.name}  ${emp.department}  ${emp.salary}`);
            }
        });
    } else if (typeof result === 'number') {
        console.log(result);
    } else if (typeof result === 'object' && result !== null) {
        console.log(`${result.name}  ${result.department}  ${result.salary}`);
    }
}

printResults(`1. الموظفين النشيطين:`, activeEmployees);
printResults(`2. الموظفين النشيطين وأداء >= 4.5:`, performanceActiveEmployees);
printResults(`3. متوسط الرواتب 💲:`, avgSalary);
printResults(`4. أسماء + قسم + مرتب جديد بعد 10% زيادة 💲⤴️:`, updatedSalaries);
printResults(`5. الموظف الأعلى أداءً في الشركة 👍:`, highestPerformer);
printResults(`6. مجموع الرواتب 💲💲💲:`, totalSalary);
