import chalk from "chalk";
import dayjs from "dayjs";

const fechaActual = dayjs().format("DD/MM/YYYY HH:mm:ss");

console.log("Fecha y hora actual:", fechaActual);

console.log(chalk.green("Bienvenida a mi aplicación de Node.js"));

console.log(chalk.yellow(`Mensaje adicional: la fecha y hora actual es ${fechaActual}`));