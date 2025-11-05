function greet(name, callback) {
  console.log("Hello, " + name);
  callback();
}

greet("Satheesh", () => {
  console.log("Welcome to JavaScript!");
});


function checkNumber(num) {
  return new Promise((resolve, reject) => {
    if (num % 2 === 0) {
      resolve("Even number");
    } else {
      reject(" Odd number");
    }
  });
}


checkNumber(4)
  .then(result => console.log(result))
  .catch(error => console.log(error));

async function handleCheck() {
  try {
    const result = await checkNumber(5);
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

handleCheck();