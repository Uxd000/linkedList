
import Node from "./Node";


export default class LinkedList {
    constructor(){
        this.headNode=null;
    }


    append(value){

        const newNode = new Node(value);

        if(!this.headNode){
            this.headNode = newNode;
            return;
        }

        let current = this.headNode;
        while(current.nextNode){
            current = current.nextNode;
        }

        current.nextNode = newNode;
    }


    prepend(value){
        this.headNode = new Node(value, this.headNode);
    }

    size(){
        let count = 0;
        let current = this.headNode;

        while (current){
            count++;
            current = current.nextNode;
        }
        return count;
    }

    head(){
        return this.headNode?.value;
    }

    tail(){
        if(!this.headNode){
            return undefined;
        }
        let current = this.headNode;
        while(current.nextNode){
            current = current.nextNode;
        }
    }

    at(index){
        if(index < 0) return undefined;

        let current = new this.headNode;
        let count = 0;

        while(current){
            if(count === index) return current.value;
            count++;
            current = current.nextNode;

        }
        return undefined;
    }

    pop() {
        if (!this.headNode) return undefined;

        if (!this.headNode.nextNode) {
        const value = this.headNode.value;
        this.headNode = null;
        return value;
        }

        let current = this.headNode;
        while (current.nextNode.nextNode) {
        current = current.nextNode;
        }

        const value = current.nextNode.value;
        current.nextNode = null;
        return value;
    }

    contains(value) {
        let current = this.headNode;

        while (current) {
        if (current.value === value) return true;
        current = current.nextNode;
        }

        return false;
    }

    findIndex(value) {
        let current = this.headNode;
        let index = 0;

        while (current) {
        if (current.value === value) return index;
        current = current.nextNode;
        index++;
        }

        return -1;
    }

    toString() {
        if (!this.headNode) return "";

        let result = "";
        let current = this.headNode;

        while (current) {
        result += `( ${current.value} ) -> `;
        current = current.nextNode;
        }

        return result + "null";
    }



}