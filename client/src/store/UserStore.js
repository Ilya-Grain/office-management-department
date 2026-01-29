import {makeAutoObservable} from "mobx"

export default class UserStore{
    constructor(){
        this._isAuth = !!localStorage.getItem('token');
        this._user = {};
        makeAutoObservable(this);
    }

    setIsAuth(bool){
        this._isAuth = bool;
    }
     setUser(user){
        this._user = user;
    }

    login(token,userData){
        localStorage.setItem('token', token);
        this.setIsAuth(true);
        this.setUser(userData);
    }

    logout(){
        localStorage.removeItem('token');
        this.setIsAuth(false);
        this.setUser({});
    }

    get isAuth(){
        return this._isAuth;
    }
    get user(){
        return this._user;
    }
}
