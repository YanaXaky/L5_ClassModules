import Grade from "./Grade.js";
export default class FinalGrade extends Grade {
    #type;
    constructor(sub, mark, ok, type) {
        super(sub, mark, ok);
        this.#type = type;
    }
    get type() {
        return this.#type;
    }
    set type(v) {
        this.#type = v;
    }
    show() {
        console.log({
            subject: this.sub,
            mark: this.mark,
            passed: this.ok,
            type: this.#type
        });
    }
    delete() {
        super.delete();
        this.#type = null;
    }
    copy() {
        return this;
    }
    static clone(x) {
        return new FinalGrade(x.sub, x.mark, x.ok, x.type);
    }
}