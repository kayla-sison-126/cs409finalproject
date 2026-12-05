# Beauty Bucket API

Auth: protected routes need header `Authorization: Bearer <jwt>`.
Errors: always `{ "error": "message" }` with 400/401/403/404.
IDs: MongoDB `_id` strings.

Product object (used in shelf, wishlist, posts):
{ apiProductId, name, brand, image, productType, category }
Shade object: { name, hex }  (optional)

## Auth + users  (Member 1)
POST /api/auth/register   {username, email, password}  -> {token, user}
POST /api/auth/login      {email, password}            -> {token, user}
GET  /api/auth/me         (auth)                       -> user
GET  /api/users?q=        search by username           -> [user]
GET  /api/users/:id                                    -> {user, productCount, friendCount}
PUT  /api/users/me        (auth) {name, bio}           -> user
POST   /api/users/:id/friend  (auth)  add friend       -> {ok}
DELETE /api/users/:id/friend  (auth)  remove friend    -> {ok}
User never includes passwordHash.

## Posts  (Member 2)
GET  /api/posts?scope=feed|user&userId=&category=&type=
       feed = my posts + friends' posts, newest first
     -> [{_id, author:{_id,username,name}, type, caption, product, shade,
          likeCount, likedByMe, commentCount, createdAt}]
POST   /api/posts            (auth) {type, caption?, product, shade?} -> post
DELETE /api/posts/:id        (auth, author only)
POST   /api/posts/:id/like   (auth) toggles                -> {liked, likeCount}
GET    /api/posts/:id/comments                             -> [comment]
POST   /api/posts/:id/comments (auth) {text}               -> comment

## Products, shelf, wishlist  (Member 3)
GET  /api/products?types=lipstick,blush&categories=powder&tags=Vegan
       all params optional, comma-separated; omit for "Any"
     -> [product]  (server caches the full makeup API list)
GET  /api/users/:id/shelf?category=&q=      -> [{_id, product, shade, createdAt}]
GET  /api/users/:id/wishlist?category=&q=   -> same
POST   /api/shelf     (auth) {product, shade?, share?: bool, caption?} -> item
POST   /api/wishlist  (auth) {product, shade?, share?: bool, caption?} -> item
DELETE /api/shelf/:itemId     (auth, owner only)
DELETE /api/wishlist/:itemId  (auth, owner only)