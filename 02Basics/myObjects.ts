const user = {
    name: "Praveen",
    email: "yenugulapraveenkumar@gmail.com",
    isActive: true
}

function createUser({ name, isPaid }: { name: string; isPaid: boolean }) {}

createUser({ name: "praveen", isPaid: false })


function createCourse():{name: string, price: number}{
    return {name: "praveen", price: 299}
}

export {}