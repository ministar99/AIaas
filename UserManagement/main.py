from fastapi import FastAPI, Depends, Request
from database import Base, get_db,engine
from sqlalchemy.orm import Session
from models import User, board
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware
from sqlalchemy import desc


app = FastAPI()
Base.metadata.create_all(engine)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:8000"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(
    SessionMiddleware,
    secret_key="helloworld",
    max_age=86400,
    same_site="none",
    https_only=True,

)

@app.post('/login')
async def doLogin(request: Request, db:Session = Depends(get_db)):
    data = await request.json()
    print(data)
    loginid = data.get("loginid")
    password = data.get("password")
    person = db.query(User).filter(User.loginid == loginid, User.password==password).first()
    if person:
        request.session["loginid"] = loginid
        return{"result":"ok"}
    return {"result":"fail"}

@app.get("/checkLogin")
async def checkLogin(request: Request, db:Session = Depends(get_db)):
    if request.session.get("loginid"):
        return {"result":"ok"}
    return {"result":"fail"}

@app.get("/logout")
async def logout(request: Request, db:Session = Depends(get_db)):
    request.session.clear()
    if 'loginid' in request.session:
        print('not logout')
    else:
        print("logeed out")

@app.post("/signup")
async def signup(request: Request, db:Session = Depends(get_db)):
    data = await request.json()
    print(data)
    loginid = data.get("loginid")
    password = data.get("password")
    try:
        user = User(loginid=loginid, password=password)
        db.add(user)
        db.commit()
        db.refresh(user)
        return {"result":"ok"}
    except Exception as e:
        return {"result":"fail"}

@app.get("/posts")
async def posts(request: Request, db:Session = Depends(get_db)):
    posts_list =db.query(board).order_by(desc(board.created)).all()
    return posts_list

@app.post("/posts")
async def posts_write(request: Request, db:Session = Depends(get_db)):
    current_loginid = request.session["loginid"]
    if not current_loginid:
        return {"result":"fail"}

    data = await request.json()
    title = data.get("title")
    content = data.get("content")

    try:
        db_post =board(
            writer=current_loginid,
            title=title,
            content=content

        )
        db.add(db_post)
        db.commit()
        db.refresh(db_post)
        return {"result":"ok"}
    except Exception as e:
        return {"result":"fail"}

@app.get("/getposting/{id}")
async def gotPosting(id:int, db:Session = Depends(get_db)):
    try:
        post = db.query(board).filter(board.id == id).first()
        return post
    except Exception:
        return {"result":"fail"}



@app.get("/user")
async def getlist(db:Session = Depends(get_db)):
    users = db.query(User).all()
    return users

@app.get("/user/{id}")
async def getOne(id:int, db:Session = Depends(get_db)):
    user = db.query(User).filter(User.id == id).first()
    return user


@app.post("/user/{name}/{gender}/{mobile}")
async def insert(name:str, gender:str,mobile:str, db:Session = Depends(get_db)):
    user = User(name=name,gender=gender,mobile=mobile)
    db.add(user)
    db.commit()
    db.refresh(user)
    return {"message":"ok"}

@app.put("/user/{id}/{name}/{gender}/{mobile}")
async def update(id:int, name:str, gender:str, mobile:str, db:Session = Depends(get_db)):
    user =db.query(User).filter(User.id == id).first()
    user.name = name
    user.gender = gender
    user.mobile = mobile
    db.commit()
    db.refresh(user)
    return {"message":"ok"}

@app.delete("/user/{id}")
async def delete(id:int, db:Session = Depends(get_db)):
    user = db.query(User).filter(User.id == id).first()
    db.delete(user)
    db.commit()
