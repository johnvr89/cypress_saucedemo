/// <reference types="cypress" />

context('Network Requests', () => {
  beforeEach(() => {
    cy.visit('https://www.demoblaze.com')
  })

  // Manage HTTP requests in your app

  it('Sign up - Usuario nuevo', () => {
    //creo un user dinamico para que cada vez que ejecute el test no falle por usuario existente
    const randomNumber = Math.floor(Math.random() * 900);
    const dynamicUsername = `johnvera${randomNumber}`;
    cy.log(`Usuario creado: ${dynamicUsername}`);
    
    cy.request('POST', 'https://api.demoblaze.com/signup', {
      username: dynamicUsername,
      password: 'cGFzczEyMw=='
      })
      .should((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.eq("")
        expect(response).to.have.property('headers')
        expect(response).to.have.property('duration')
      })
  })

  it('Sign up - Usuario ya existe', () => {
    cy.request('POST', 'https://api.demoblaze.com/signup', {
      username: 'carlosmanuel2',
      password: 'cGFzczEyMw=='
      })
      .should((response) => {
        expect(response.status).to.eq(200)
        //compruebo que el usuario ya existe
        expect(response.body.errorMessage).to.eq('This user already exist.')
        expect(response).to.have.property('headers')
        expect(response).to.have.property('duration')
      })
  })

  it('Login - Correcto', () => {
    cy.request('POST', 'https://api.demoblaze.com/login', {
      username: 'johnvera8',
      password: 'cGFzczEyMw=='
      })
      .should((response) => {
        expect(response.status).to.eq(200)
        //compruebo que el usuario ya existe
        expect(response.body).to.contains('Auth_token')
        expect(response).to.have.property('headers')
        expect(response).to.have.property('duration')
      })
  })  

  it('Login - Incorrecto', () => {
    cy.request('POST', 'https://api.demoblaze.com/login', {
      username: 'carlosmanuel2',
      password: 'kkk'
      })
      .should((response) => {
        expect(response.status).to.eq(200)
        //compruebo que el usuario ya existe
        expect(response.body.errorMessage).to.eq('Wrong password.')
        expect(response).to.have.property('headers')
        expect(response).to.have.property('duration')
      })
  })    

})
