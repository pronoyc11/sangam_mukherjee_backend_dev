
type user = {
    id: number,
    name: string,
    role: "user" | "super-admin"
}

const users: user[] = [
    {
        id: 1,
        name: "Robin",
        role: "user"
    },
    {
        id: 2,
        name: "Tobin",
        role: "super-admin"
    },
]


function testUser(id: number, newFunc: (error: Error | null, user?: user) => void): void {
    const theParticular = users.find((user, index) => user.id === id);

    if (theParticular) {
        newFunc(null, theParticular);
        return;
    } else {
        newFunc(new Error(`User with this id ${id} doesn't exist`));
        return;
    }
}

// testUser(3, (error, user) => {
//     console.log(user);
//     return;
// })

function findUserWithPromise(id: number): Promise<user> {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const theParticular = users.find((user, index) => user.id === id);
            if (theParticular) {
                resolve(theParticular);
                return;
            } else {
                reject(new Error("not found"));
                return;
            }
        }, 1000)
    })

}

