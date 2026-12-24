# Blog API

A blog with a REST API backend (Express + Prisma) and two front-ends:
one for readers, one for writing and managing posts.
Built for The Odin Project.

## Beyond the assignment

Odin's assignment has a single author. Here, every logged-in user can write,
edit, publish and delete their own posts on the reader site, so anyone trying
the project can test writing with their own account. The author site stays
for the AUTHOR account only, which can unpublish or delete any post and
delete any comment, but can't publish or edit other users' posts, or edit
their comments. Only a comment's writer can edit it.