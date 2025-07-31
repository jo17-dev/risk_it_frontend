// this is a mapping for status code from my backend

export const StatusCode: {[key: string] : string} = {
    "00000": "The operation succeeded",
    "10000": "There was an error while processsing",
    "10001": "the full name required",
    "10002": "The email is required",
    "10003": "This email is not valid",
    "10004": "This email is already used",
    "10005": "The password is required",
    "10006": "The password is not valid",
    "10007": "The email has been sent",
    "10008": "There was not sent",
    "10009": "The full name is not long enough",
    "10010": "The corresponding account was not found",
    "10011": "Not authorized. The password is wrong",
    "10012": "The account is not activated yet",
    "10013": "The email verification succed",
    "10014": "The email verification did not pass"
}