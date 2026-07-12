// student_class.ts (หรือนำไปใส่ใน index.ts)

class Student {
 
    name: string;
    id: string; 
    scores: number[];

    constructor(name: string, id: string) {
        this.name = name;
        this.id = id;
        this.scores = [];
    }


    addScore(score: number): void {
        this.scores.push(score);
    }


    getAverage(): number {
        if (this.scores.length === 0) {
            return 0; 
        }

        const totalScore = this.scores.reduce((sum, current) => sum + current, 0);
        return totalScore / this.scores.length;
    }
}


const john = new Student("John", "66001");
john.addScore(85);
john.addScore(92);
john.addScore(78);

console.log(`John's average score is: ${john.getAverage()}`);