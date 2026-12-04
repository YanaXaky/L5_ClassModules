export default class Grade {
    #sub;
    #mark;
    #ok;
    constructor(sub, mark, ok = false) {
        this.#sub = sub;
        this.#mark = mark;
        this.#ok = ok;
        this.#check();
    }
    get sub() {
        return this.#sub;
    }
    set sub(v) {
        this.#sub = v;
    }
    get mark() {
        return this.#mark;
    }
    set mark(v) {
        this.#mark = v;
        this.#check();
    }
    get ok() {
        return this.#ok;
    }
    set ok(v) {
        this.#ok = v;
    }
    #check() {
        this.#ok = this.#mark >= 4;
    }
    show() {
        console.log({
            subject: this.#sub,
            mark: this.#mark,
            passed: this.#ok
        });
    }
    delete() {
        this.#sub = null;
        this.#mark = null;
        this.#ok = null;
    }
    copy() {
        return this;
    }
    static clone(x) {
        return new Grade(x.sub, x.mark, x.ok);
    }
}