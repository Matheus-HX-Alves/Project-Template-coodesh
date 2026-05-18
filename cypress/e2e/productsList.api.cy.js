const { parseJsonBody } = require('../utils/apiResponse');

describe('Products API', () => {
  it('deve retornar status 200 e lista de produtos valida', () => {
    cy.request('GET', '/api/productsList').then((response) => {
      const body = parseJsonBody(response.body);

      expect(response.status).to.eq(200);
      expect(body).to.have.property('products');
      expect(body.products).to.be.an('array').and.not.be.empty;

      body.products.forEach((product) => {
        expect(product).to.have.property('id').and.not.be.null;
        expect(product).to.have.property('name').and.not.be.empty;
        expect(product).to.have.property('price').and.not.be.empty;
        expect(product).to.have.property('brand').and.not.be.empty;
        expect(product).to.have.property('category').and.not.be.null;
      });
    });
  });
});
