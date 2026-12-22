export const compilerConfig = {
    enabled: false,

    endpoint: "",

    timeout: 30000,

    maxCodeLength: 20000,

    maxInputLength: 10000,

    languages: {
        c: {
            name: "C",
            filename: "main.c"
        },

        cpp: {
            name: "C++",
            filename: "main.cpp"
        },

        java: {
            name: "Java",
            filename: "Main.java"
        }
    }
};