export class LoginPage {
    readonly page: any;
    readonly userInput: any;
    readonly passInput: any;
    readonly loginBtn: any;
    

    constructor(page: any){
        this.page = page;
        this.userInput = page.getByPlaceholder('Username');
        this.passInput = page.getByPlaceholder('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login'});
    }

    async login(user: string, pass: string){
        await this.userInput.fill(user);
        await this.passInput.fill(pass);
        await this.loginBtn.click();
    }
}