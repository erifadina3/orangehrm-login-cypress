# OrangeHRM & Reqres Automation dengan Cypress

Kumpulan automation test yang saya buat selama belajar QA (bootcamp Sanbercode). Mencakup UI testing pada
[OrangeHRM demo](https://opensource-demo.orangehrmlive.com) dan API testing pada [Reqres](https://reqres.in).

## Isi repo

| File di `cypress/e2e/`          | Fokus                                                                           | Jumlah test |
| ------------------------------- | ------------------------------------------------------------------------------- | ----------- |
| `quiz3_LoginTestCase.cy.js`     | Test case fitur login (positif, negatif, validasi field, navigasi, placeholder) | 10          |
| `tugas16_intercept.cy.js`       | Validasi respons jaringan memakai `cy.intercept`                                | 7           |
| `tugas17_automationPOM.cy.js`   | Login dengan Page Object Model                                                  | 7           |
| `tugas18_APIautomation.cy.js`   | API testing dengan `cy.request` (GET, POST, PUT, PATCH, DELETE, login)          | 9           |
| `project_akhir_orangehrm.cy.js` | Login, Forgot Password, dan Directory dengan POM, intercept, dan session        | 8           |

Page Object ada di `cypress/pages/` (`OrangeHrmLoginPage`, `OrangeHrmDashboardPage`).

## Tools

Cypress, JavaScript, Page Object Model, `cy.intercept`, `cy.session`, `cy.request`.

## Cara menjalankan

Syarat: Node.js 18 atau lebih baru.

```bash
git clone https://github.com/erifadina3/orangehrm-login-cypress.git
cd orangehrm-login-cypress
npm install

npm run cy:open     # mode interaktif
npm test            # semua spec, headless
npm run test:login  # satu spec saja
```

Script yang tersedia: `test:login`, `test:intercept`, `test:pom`, `test:api`, `test:final`.

### Test API (Reqres)

API key bersifat opsional. Kalau Reqres suatu saat mewajibkannya, jalankan dengan environment variable
(jangan commit key-nya):

```bash
# macOS / Linux
CYPRESS_REQRES_API_KEY=isi_key_kamu npm run test:api

# Windows PowerShell
$env:CYPRESS_REQRES_API_KEY="isi_key_kamu"; npm run test:api
```

## Catatan

- Aplikasi demo bisa berubah atau lambat sewaktu-waktu, jadi test UI yang gagal belum tentu salah script.
- Validasi login OrangeHRM menampilkan pesan "Required" di bawah kolom (bukan kotak error), dan test sudah disesuaikan dengan itu.

## Rencana perbaikan

- Pindahkan data uji ke `cypress/fixtures`.
- Ganti `cy.wait(ms)` dengan menunggu alias `cy.intercept`.
- Tambahkan laporan HTML (Mochawesome) dan GitHub Actions.
