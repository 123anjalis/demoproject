function addTwo(num) {
    // num.toUpperCase(); not allow this function if the function type is number 
    return num + 2;
}
function getUpper(val) {
    return val.toUpperCase();
}
function signUp(name, email, isPaid = false) {
}
addTwo(2);
getUpper("Praveen");
signUp("Praveen", "praveen@gmail.com");
signUp("sai sudha", "saisudha@gmail.com", true);
export {};
