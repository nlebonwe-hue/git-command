const DECLARATIONS = [];
const HEADER = `
<div class="row border border-primary">
  <div class="col-md-1 border-end border-primary">Date</div>
  <div class="col-md-2 border-end border-primary">First Parent</div>
  <div class="col-md-2 border-end border-primary">Second Parent</div>
  <div class="col-md-2 border-end border-primary">Child</div>
  <div class="col-md-1 border-end border-primary">Birth Date</div>
  <div class="col-md-2 border-end border-primary">Company</div>
  <div class="col-md-2 border-end border-primary">Status</div>
</div>
`;

const recharger = async () => {
  console.log("Recharger les declarations");

  const response = await fetch("http://localhost:8080/declarations");
  const declarations = await response.json();

  const declarationsAsHtml = declarations.map((declaration, index) => {
    //const registered = declaration.registered;
    //const status = declaration.status;

    //la  destructuration permet de recuperer les valeurs des proprietes d'un objet et de les assigner a des variables
    const {
      registered,
      status,
      firstParent: {
        firstName: fpFirstName,
        lastName: fpLastName,
        email: fpEmail,
        phone: fpPhone,
      },
    } = declaration;

    const {
      firstName: spFirstName,
      lastName: spLastName,
      email: spEmail,
      phone: spPhone,
    } = declaration.secondParent;

    const {
      firstName: childFirstName,
      lastName: childLastName,
      birthDate: childBirthDate,
    } = declaration.child;
    const { name: companyName, address: companyAddress } = declaration.company;

    return `<div class="container declarations">
    <div class="row border border-primary">
          <div class="col-md-1 border-end border-primary mb-0 text-sm"> 
           ${registered}</div>
          <div class="col-md-2 border-end border-primary mb-0 text-sm">
          ${fpFirstName} ${fpLastName}<br>
          ${fpEmail}<br>
          ${fpPhone}</div>
          <div class="col-md-2 border-end border-primary mb-0 text-sm">
          ${spFirstName} ${spLastName}<br>
          ${spEmail}<br>
          ${spPhone}</div>
          <div class="col-md-2 border-end border-primary mb-0 text-sm">
          ${childFirstName} ${childLastName}
          </div>
          <div class="col-md-1 border-end border-primary mb-0 text-sm">
          ${childBirthDate}
          </div>
          <div class="col-md-2 border-end border-primary mb-0 text-sm">
          ${companyName}<br>
          ${companyAddress}
          </div>
          <div class="col-md-2 border-end border-primary mb-0 text-sm">
          ${status}
          </div>
        </div>
        </div>
    `;
  });
  document.getElementById("declarations").innerHTML =
    HEADER + declarationsAsHtml.join("");
};
