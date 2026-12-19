describe('API Automation - cy.request() pada reqres.in', () => {
    const BASE_URL = 'https://reqres.in/api';
    const API_KEY = Cypress.env('REQRES_API_KEY');

    // Dipakai test lain secara berurutan: TC-003 membuat user, TC-004 sampai TC-006 memakainya.
    let createdUserId = null;

    const baseOptions = {
        failOnStatusCode: false,
        timeout: 20000,
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
    };

    // Menambahkan header x-api-key hanya kalau key tersedia.
    const withKey = (options) => ({
        ...baseOptions,
        ...options,
        headers: {
            ...baseOptions.headers,
            ...(API_KEY ? { 'x-api-key': API_KEY } : {}),
        },
    });

    it('TC-001: GET List Users - status 200 dan data berisi daftar user', () => {
        cy.request(withKey({ method: 'GET', url: `${BASE_URL}/users?page=2` })).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.page).to.eq(2);
            expect(res.body.data).to.be.an('array').and.not.be.empty;
        });
    });

    it('TC-002: GET Single User - status 200 dan data user ID 5 benar', () => {
        cy.request(withKey({ method: 'GET', url: `${BASE_URL}/users/5` })).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.data.id).to.eq(5);
        });
    });

    it('TC-003: POST Create User - status 201 dan ID user baru didapat', () => {
        const userData = { name: 'Mochammad Erif', job: 'QA Engineer' };

        cy.request(withKey({ method: 'POST', url: `${BASE_URL}/users`, body: userData })).then((res) => {
            expect(res.status).to.eq(201);
            expect(res.body).to.have.property('id');
            expect(res.body.name).to.eq(userData.name);
            createdUserId = res.body.id;
        });
    });

    it('TC-004: PUT Update User - status 200 dan job terupdate', function () {
        if (!createdUserId) this.skip(); // TC-003 belum berhasil, test ini ditandai pending

        const updatedData = { name: 'Mochammad Erif', job: 'Senior QA Lead' };

        cy.request(withKey({ method: 'PUT', url: `${BASE_URL}/users/${createdUserId}`, body: updatedData })).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.job).to.eq(updatedData.job);
        });
    });

    it('TC-005: PATCH Partial Update - status 200 dan name terupdate', function () {
        if (!createdUserId) this.skip();

        const partialData = { name: 'Mochammad Erif Dinata' };

        cy.request(withKey({ method: 'PATCH', url: `${BASE_URL}/users/${createdUserId}`, body: partialData })).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.name).to.eq(partialData.name);
        });
    });

    it('TC-006: DELETE User - status 204 (No Content)', function () {
        if (!createdUserId) this.skip();

        cy.request(withKey({ method: 'DELETE', url: `${BASE_URL}/users/${createdUserId}` })).then((res) => {
            expect(res.status).to.eq(204);
            expect(res.body).to.be.empty;
        });
    });

    it('TC-007: POST Login Sukses - status 200 dan token diterima', () => {
        const loginData = { email: 'eve.holt@reqres.in', password: 'cityslicka' };

        cy.request(withKey({ method: 'POST', url: `${BASE_URL}/login`, body: loginData })).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body).to.have.property('token');
        });
    });

    it('TC-008: POST Login Gagal (tanpa password) - status 400 dan pesan error', () => {
        const loginData = { email: 'peter@klaven' };

        cy.request(withKey({ method: 'POST', url: `${BASE_URL}/login`, body: loginData })).then((res) => {
            expect(res.status).to.eq(400);
            expect(res.body.error).to.eq('Missing password');
        });
    });

    it('TC-009: GET Single User tidak ditemukan - status 404', () => {
        cy.request(withKey({ method: 'GET', url: `${BASE_URL}/users/99999` })).then((res) => {
            expect(res.status).to.eq(404);
        });
    });
});