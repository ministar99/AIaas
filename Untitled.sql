show databases;
use kakao3;
select * from menu;
insert into menu value(1, '아메리카노', 2000);

create table user(
	id int primary key,
    name varchar(48) not null,
    gender varchar(2), 
    mobile varchar(15));

desc user;

insert into user values(1, '김민규', '남', '555555555');

select * from user;

update menu set price=2400 where name='아메리카노';