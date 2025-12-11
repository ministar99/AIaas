from sqlalchemy import Column, Integer, String, DateTime
from database import Base
import datetime


class User(Base):
    __tablename__ = 'user'
    id = Column(Integer, primary_key = True) #auto increment가 기본설정
    loginid = Column(String(24))
    password = Column(String(24))
    name = Column(String(48), nullable = False)
    gender = Column(String(6))
    mobile = Column(String(20))

class board(Base):
    __tablename__ = 'board'
    id = Column(Integer, primary_key = True, autoincrement = True)
    title = Column(String(256), nullable = False)
    content = Column(String(5000), nullable = True)
    writer = Column(String(20))
    hit = Column(Integer, default=0)
    created = Column(DateTime, default=datetime.datetime.now)
    updated = Column(DateTime, default=datetime.datetime.now, onupdate=datetime.datetime.now)



##class Menu(Base):##메타데이터
  ##  __tablename__ = "menu"
  ##  id = Column(Integer, primary_key=True)
  ##  name = Column(String(20), nullable = False)
  ##  price = Column(Integer, nullable = False)