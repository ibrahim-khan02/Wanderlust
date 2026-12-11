// for custom errors
// with extended version of error
class ExpressError extends Error{
constructor(statusCode , message)
{
   super();
   this.statusCode = statusCode;
   this.message = message; 
}
}
module.exports = ExpressError;
