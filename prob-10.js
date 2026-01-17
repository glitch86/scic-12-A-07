const pingPong = () => {
  const limit = 20;
  for (let index = 1; index <= limit; index++) {
    if (index % 3 === 0 && index % 5 === 0) {
      console.log("PingPong");
    } else if (index % 3 === 0) {
      console.log("Ping");
    } else if (index % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(index);
    }
  }
};

