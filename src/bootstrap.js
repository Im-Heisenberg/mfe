import faker from 'faker';

const cartMount = (element) =>{
const amount = faker.finance.amount();
element.innerHTML += `<h1>Hello from Cart!Your Amount is ${amount}</h1>`;
}

if(process.env.NODE_ENV === 'development') {
  const devRoot = document.querySelector('#dev-cart');

  if (devRoot) {
    cartMount(devRoot);
  }
}
export { cartMount }