## next week

###
### App
- personal management
  - 🟩️ todolist
  - 🟩️ shopping list
  - 🟩️ recipes book
  - 🟨️ habbits tracker
  - 🟨️ weight tracker
- coding challenge generator
- ai interview
- ai intereview review
- algorithm explainer

### Prep work afternoon
-10 min

### App info morning
- authentication devise


```rb
  User
  has_many :teams

  Team
  has_many :teammembers
  belongs_to :user
  has_one :todolist

  Teamember
  belongs_to :team
  belongs_to :user

  Tolist
  belongs_to :team

  ShoppingList
  belongs_to :team
```
