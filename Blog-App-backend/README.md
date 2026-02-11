### bakend development  

1.Create git repo
    git init -y

in package.json 
type:module : for imports and exports

### 2.add .gitignore file 
 steps: 
   1.create .gitignore 
     inside write node_modules/
     .env

3. Create .env files for environment variables and raed from .env with "dotenv" module
npm install dotenv

4. Generate package.json 

5.Create express app 

6.Connect to database

7. Add middlewares (body parsing middlewares,err handling middlewares)  

8. Design schemas and create models  

9. Design REST APIs for all resources

### Registration & Login
### Login
for author and user and admin has common login and logout there in commonAPI.js 
### registration
user and author registration in authService.js acces by userRoute and authorRoute

### middlewares 
verifyToken 


###
error handler : it need to keep at the end in the server.js to handle the errors 

### packages to import 
npm install express
npm install mongoose
npm install dotenv
npm install nodemon
npm install jsonwebtoken
npm install bcryptjs
npm install cookie-parser

### to run:
nodemon server.js 
or
node server.js
