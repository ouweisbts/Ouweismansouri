# Le Sésame, au 131 : prompts des visuels

## La direction photo

Le gérant veut du **sérieux, du vrai, de la qualité**. Les visuels suivent donc une seule règle :
**de la street food généreuse, photographiée comme une publicité haut de gamme, sans jamais
tricher sur le produit.**

- **Le décor** : toujours le même, une ardoise anthracite mate sur un fond noir profond.
- **La lumière** : une lumière douce venue de la gauche, et derrière le plat une lueur orange de braise.
  Cet orange, c'est celui du logo : la marque se retrouve dans chaque photo.
- **La matière** : vraie et imparfaite (grains de la croûte, marques de grill, frites irrégulières).
  Jamais d'aspect plastique ou ciré.
- **L'objectif** : 100 mm, mise au point nette sur le cœur du plat.
- **Les plats** : chaque prompt reprend la **vraie recette de la carte**. Rien n'est ajouté qui ne
  soit pas dans l'assiette.

## Réglages Midjourney

1. Dans `/settings`, choisissez **la dernière version** du modèle et **désactivez la personnalisation**.
   Les prompts n'imposent pas `--v`, ils suivent donc la version que vous réglez.
2. Gardez `--style raw` et `--s 100` : Midjourney colle ainsi au texte au lieu d'embellir.
3. **Commencez par le visuel 1** (l'accueil). Une fois la meilleure image choisie, faites
   **Upscale (Subtle)**, puis copiez son lien (clic droit sur l'image, Copier le lien).
4. Ajoutez ensuite **à la fin de tous les autres prompts** : `--sref LIEN_DU_VISUEL_1`.
   Toute la série aura alors la même lumière et les mêmes couleurs.
5. **Fidélité aux vrais produits** : si vous avez une photo téléphone du vrai plat (le pain maison,
   le makloub, le tacos), glissez-la dans la zone d'image du prompt avec `--iw 1`.
   Midjourney reprendra sa forme réelle.
6. Pour chaque visuel retenu : **Upscale (Subtle)**, jamais Creative, puis téléchargez le **PNG d'origine**.

> Envoyez-moi les PNG tels quels, avec les noms de fichiers ci-dessous. Je m'occupe du recadrage,
> des versions mobile et de la compression (AVIF et WebP).

## Contrôle qualité avant de m'envoyer une image

Le gérant est pointilleux, chaque image doit passer ces 6 points :

1. **Le produit est juste** : tous les ingrédients visibles sont dans la recette.
   Par exemple, les olives noires sont sur toutes les pizzas, et il n'y a ni jalapeño ni ingrédient inventé.
2. **La matière est crédible** : la viande est bien cuite, et le fromage coule naturellement.
3. **Pas de parasite** : aucune lettre, aucun faux logo, aucune main, aucun couvert déformé.
4. **Zoom à 100 %** sur la zone nette : les grains, les bords et les marques de grill sont propres.
5. **Cohérence** : même ardoise, même lueur orange, même hauteur de vue qu'au visuel 1.
6. **Validation du gérant** avant la mise en ligne : c'est lui qui connaît ses plats.

Sur le site, la carte porte la mention discrète *« Photos : suggestions de présentation »*.

---

## Les 16 visuels indispensables

### 1. `hero-braise.png` · 16:9 · Accueil, ordinateur

Le tacos cuit à la braise, ce qui distingue le Sésame des autres snacks.

```
Wide premium street food advertising photograph of a French tacos grilled over a real charcoal barbecue: a large flour tortilla folded into a closed rectangular parcel, golden and crisp with dark charred grill marks, resting on a cast iron grill grate above glowing orange embers, the other half cut open in the foreground revealing layers of crispy golden fries, juicy grilled chicken pieces and molten creamy cheese sauce slowly oozing out, two marinated chicken skewers grilling beside it, light smoke and a few sparks rising and backlit by the ember glow, subject in the right two thirds of the frame, dark empty negative space on the left for a headline, deep black background, warm orange ember rim light, soft directional key light from the left, appetizing honest generous portion, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the cheese and the grill marks, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 16:9 --style raw --s 100 --no text, letters, logo, watermark, packaging, cutlery, people, hands, mexican taco, corn tortilla, hard taco shell, burrito, plastic look, cartoon, illustration, oversaturated
```

**Si le tacos ne sort pas bien après plusieurs essais**, gardez ce plan B pour l'accueil :

```
Wide premium food advertising photograph of skewers grilling over a real charcoal barbecue: marinated chicken skewers with golden char, hand-shaped kefta skewers of minced beef with fresh herbs, spicy merguez sausages, fat dripping onto the glowing orange embers and flaring into small flames, light smoke backlit by the ember glow, cast iron grill grate, subject in the right two thirds of the frame, dark empty negative space on the left for a headline, deep black background, warm orange ember rim light, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the grilled meat, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 16:9 --style raw --s 100 --no text, letters, logo, watermark, people, hands, plastic look, cartoon, illustration, oversaturated
```

### 2. `hero-braise-mobile.png` · 4:5 · Accueil, téléphone

Même prompt que le visuel 1, avec ces deux changements :
- remplacez `subject in the right two thirds of the frame, dark empty negative space on the left for a headline` par `subject in the lower two thirds of the frame, dark empty space at the top`,
- remplacez `--ar 16:9` par `--ar 4:5`, et ajoutez `--sref LIEN_DU_VISUEL_1`.

### 3. `braise-brochettes.png` · 3:2 · Section « La braise »

```
Close-up premium food advertising photograph of skewers grilling over glowing charcoal embers: marinated chicken skewers with golden char, hand-shaped kefta skewers of minced beef with parsley, spicy merguez sausages, boneless marinated chicken thigh with crisp caramelized edges, fat dripping and flaring into small flames, light smoke backlit by the orange ember glow, cast iron grill grate, deep black background, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the char of the meat, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 3:2 --style raw --s 100 --no text, letters, logo, watermark, people, hands, vegetables on skewers, plastic look, cartoon, oversaturated
```

### 4. `pate-fraiche.png` · 3:2 · Section « La pâte fraîche »

```
Premium food photograph of freshly made pizza dough balls resting on a floured dark wooden board, smooth soft surface with a few airy bubbles, one dough ball pressed flat into a round pizza base, a fine dusting of flour floating in a beam of warm side light, a small bowl of flour and a ladle of red tomato sauce at the edge, dark charcoal slate surface, deep black background, warm orange glow from behind, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the dough texture, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 3:2 --style raw --s 100 --no text, letters, logo, watermark, people, hands, rolling pin, plastic look, cartoon, oversaturated
```

### 5. `pain-maison.png` · 3:2 · Section « Le fait maison »

> Sur la carte, le pain maison est un grand pain plat et moelleux, ouvert comme une poche.
> Le mieux est de photographier un vrai pain au téléphone et de l'utiliser comme image de référence (réglage 5).
> **À vérifier avec le gérant** : s'il n'y a pas de sésame dessus, retirez `sprinkled with toasted sesame seeds`.

```
Premium food photograph of freshly baked homemade Turkish-style flatbreads just out of the oven on a dark baking tray, large oval breads, puffy and soft with a light golden crust and a few darker baked spots, sprinkled with toasted sesame seeds, one bread torn open showing a soft airy crumb with a wisp of steam, a few loose sesame seeds on the tray, dark charcoal slate surface, deep black background, warm orange glow from behind, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the crust and the crumb, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 3:2 --style raw --s 100 --no text, letters, logo, watermark, people, hands, paper bag, plastic look, cartoon, oversaturated
```

### 6. `tacos-braise.png` · 4:5 · Carte, Tacos

```
Premium street food advertising photograph of a French tacos cut in half, the two halves stacked on parchment paper: a large flour tortilla folded into a closed rectangular parcel, grilled over charcoal until golden and crisp with dark grill marks, the cut side revealing generous layers of crispy golden fries, grilled chicken pieces, minced kefta beef, lettuce, tomato and onion, molten creamy cheese sauce oozing out, a small ramekin of cheese sauce beside it, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, appetizing honest generous portion, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the cut side, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, packaging, cutlery, people, hands, mexican taco, corn tortilla, hard taco shell, burrito, plastic look, cartoon, oversaturated
```

### 7. `sandwich.png` · 4:5 · Carte, Sandwichs

> Fidèle à la carte : pain maison plat ouvert en poche, viande grillée, salade, tomate, oignon rouge.

```
Premium street food advertising photograph of a generous sandwich in a homemade Turkish-style flatbread, large, puffy and soft with a light golden crust, split open like a pocket and stuffed with juicy grilled marinated chicken from the skewer, crisp lettuce, tomato slices, thin red onion and a drizzle of white sauce, on a dark wooden board with a small ramekin of pickled yellow peppers beside it, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, appetizing honest generous portion, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the filling, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, packaging, cutlery, people, hands, plastic look, cartoon, oversaturated
```

### 8. `pizza-burrata.png` · 4:5 · Carte, Pizzas

La pizza signature Burrata.

```
Premium food advertising photograph, three-quarter view of a hand-stretched pizza on a dark wooden board, fresh homemade dough with a golden puffy crust and light charred spots, red tomato base, melted mozzarella, a whole creamy burrata torn open in the center, halved cherry tomatoes, fresh basil leaves, a handful of fresh rocket, black olives, a thin drizzle of olive oil, steam rising, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the burrata, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, pizza cutter, cutlery, people, hands, plastic look, cartoon, oversaturated
```

### 9. `assiette-grillade.png` · 4:5 · Carte, Assiettes

```
Premium food advertising photograph, three-quarter view of a generous grilled plate on a dark matte ceramic plate: a chicken skewer and a kefta skewer with golden char from the charcoal grill, a spicy merguez sausage, a pile of thick-cut homemade fries with irregular golden edges, a fresh green salad with tomato, and a portion of creamy pasta with parmesan cream, light steam rising, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, appetizing honest generous portion, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the grilled meat, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, cutlery, people, hands, rice, plastic look, cartoon, oversaturated
```

### 10. `burger-maison.png` · 4:5 · Carte, Burger

```
Premium street food advertising photograph, eye-level close-up of a homemade burger: a soft toasted sesame bun, a thick juicy butcher beef patty with a dark seared crust, a melting slice of orange cheddar and a slice of pale Leerdammer cheese with its characteristic holes, crispy smoked beef bacon, crispy fried onions, crunchy pickles, fresh lettuce and tomato, a drip of sauce, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, appetizing honest generous portion, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the melting cheese, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, packaging, skewer through the burger, cutlery, people, hands, plastic look, cartoon, oversaturated
```

### 11. `makloub.png` · 4:5 · Carte, Makloub

```
Premium street food advertising photograph of a Tunisian makloub: a round pizza dough flatbread baked until puffy and golden with light charred spots, folded in half like a large half moon around a generous filling of grilled chicken, crispy golden fries, lettuce, tomato and onion, creamy cheese sauce oozing out of the fold, wrapped halfway in parchment paper, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, appetizing honest generous portion, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the filling, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, packaging, cutlery, people, hands, mexican taco, calzone, plastic look, cartoon, oversaturated
```

### 12. `salade-cesar.png` · 4:5 · Carte, Salades

```
Premium food advertising photograph, three-quarter view of a generous Caesar salad in a dark matte ceramic bowl: mixed fresh salad leaves, crispy golden breaded chicken strips, toasted croutons, thin parmesan shavings, halved cherry tomatoes, a drizzle of creamy Caesar dressing, fresh and crisp, dark charcoal slate surface, deep black background, warm orange rim light, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the chicken and parmesan, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, cutlery, people, hands, egg, anchovies, plastic look, cartoon, oversaturated
```

### 13. `tex-mex.png` · 4:5 · Carte, Tex Mex et Menu enfant

```
Premium street food advertising photograph of a black metal basket lined with parchment paper filled with golden crispy chicken tenders, glazed chicken wings, chicken nuggets, crispy triangular samosas, and thick-cut homemade fries, two small ramekins of sauce beside it, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, appetizing honest generous portion, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the crispy breading, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, packaging, cutlery, people, hands, plastic look, cartoon, oversaturated
```

### 14. `desserts.png` · 4:5 · Carte, Desserts

```
Premium food advertising photograph of three homemade desserts on a dark charcoal slate surface: a tiramisu in a small glass with cocoa dusting, a crème brûlée in a ramekin with a crackled caramelized top, and a warm chocolate fondant with a molten center flowing out, a few cocoa crumbs, deep black background, warm orange rim light, soft directional key light from the left, homemade look, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the molten chocolate, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, packaging, people, hands, plastic look, cartoon, oversaturated
```

### 15. `braises.png` · 16:9 · Fond du bandeau « Commander »

Une texture, pas un plat : elle sert de fond derrière un grand titre.

```
Abstract close-up photograph of glowing charcoal embers in the dark, deep orange and red glow, fine white ash, a few tiny rising sparks, very dark and moody, most of the frame in deep black shadow, shallow depth of field, soft bokeh, 100mm lens at f/2.8, subtle film grain, photorealistic --ar 16:9 --style raw --s 100 --no text, letters, logo, watermark, food, grill grate, people, flames, cartoon, oversaturated
```

### 16. `sesame-texture.png` · 3:2 · Texture de marque

```
Top-down macro photograph of toasted golden sesame seeds scattered on a matte black surface, a denser cluster in the lower right corner fading into sparse single seeds and then empty black space, raking warm orange side light revealing the texture of each seed, deep clean blacks, 100mm macro lens at f/8, sharp focus, subtle film grain, photorealistic --ar 3:2 --style raw --s 100 --no text, letters, logo, watermark, bowl, spoon, cartoon, oversaturated
```

---

## 6 visuels complémentaires (si vous avez le temps)

### 17. `pizza-orientale.png` · 4:5 · Carte, Pizzas

```
Premium food advertising photograph, three-quarter view of a hand-stretched pizza on a dark wooden board, fresh homemade dough with a golden puffy crust and light charred spots, red tomato base, melted mozzarella, sliced spicy merguez sausages with crisp edges, strips of green and red bell pepper, onion, black olives, steam rising, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the merguez, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, pizza cutter, cutlery, people, hands, pepperoni, plastic look, cartoon, oversaturated
```

### 18. `pizza-tartiflette.png` · 4:5 · Carte, Pizzas

```
Premium food advertising photograph, three-quarter view of a hand-stretched white pizza on a dark wooden board, fresh homemade dough with a golden puffy crust, cream base, melted raclette cheese bubbling with golden spots, sliced potatoes, crispy smoked beef bacon bits, onion, halved cherry tomatoes, a handful of fresh rocket, black olives, steam rising, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the melted cheese, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, pizza cutter, cutlery, people, hands, tomato sauce, plastic look, cartoon, oversaturated
```

### 19. `roule.png` · 4:5 · Carte, Sandwichs

```
Premium street food advertising photograph of a rolled pizza dough wrap baked until golden with light charred spots, cut in half on a diagonal, the cut side revealing a tight spiral of melted cheese, grilled chicken, kefta and creamy cheese sauce, on parchment paper, dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, appetizing honest generous portion, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the cut side, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, packaging, cutlery, people, hands, tortilla, burrito, plastic look, cartoon, oversaturated
```

### 20. `salade-burrata.png` · 4:5 · Carte, Salades

```
Premium food advertising photograph, three-quarter view of a fresh salad in a dark matte ceramic bowl: a whole creamy burrata torn open, fresh rocket and mixed salad leaves, halved cherry tomatoes, thin red onion rings, a spoon of green basil pesto, a drizzle of dark balsamic reduction, dark charcoal slate surface, deep black background, warm orange rim light, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the burrata, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 4:5 --style raw --s 100 --no text, letters, logo, watermark, cutlery, people, hands, plastic look, cartoon, oversaturated
```

### 21. `frites-maison.png` · 1:1 · Carte, Tex Mex

```
Premium street food advertising photograph of a generous cone of thick-cut homemade fries, irregular golden crispy edges, a few skin-on ends, flakes of salt, light steam rising, standing in a black metal cone holder on a dark charcoal slate surface, deep black background, warm orange ember rim light, soft directional key light from the left, natural imperfections, real textures, 100mm lens at f/4, sharp focus on the crispy edges, subtle film grain, rich warm tones, deep clean blacks, photorealistic --ar 1:1 --style raw --s 100 --no text, letters, logo, watermark, packaging, ketchup bottle, people, hands, plastic look, cartoon, oversaturated
```

### 22. `sauces.png` · 3:2 · Carte, Sauces

```
Premium food photograph, top-down view of twelve small black ramekins of different sauces in neat rows on a dark charcoal slate surface: mayonnaise, red harissa, ketchup, white garlic sauce, burger sauce, barbecue sauce, tartar sauce, yellow curry sauce, orange spicy sauce, sweet chili sauce, mustard, creamy cheese sauce, glossy textures, warm orange rim light, soft directional key light from the left, deep clean blacks, 100mm lens at f/8, sharp focus, subtle film grain, photorealistic --ar 3:2 --style raw --s 100 --no text, letters, labels, logo, watermark, spoons, people, hands, cartoon, oversaturated
```

---

## Les vraies photos à faire sur place

L'IA sert pour les plats. **La salle, la devanture et le grill doivent être de vraies photos** :
le Sésame vient d'être rénové, et c'est exactement ce que le client doit voir avant de venir.

À faire au téléphone, en qualité maximale :

| Fichier | Quoi | Conseil |
|---|---|---|
| `devanture.jpg` | La façade et l'enseigne | En journée, téléphone à hauteur de poitrine, lignes verticales bien droites |
| `salle-1.jpg` | La salle rénovée, vue d'ensemble | Depuis un coin, toutes les lumières allumées, tables propres et vides |
| `salle-2.jpg` | Un détail de la déco ou du comptoir | Au plus près, en mode portrait du téléphone |
| `grill.jpg` | Le grill à braise pendant le service | Sans visage, ou avec l'accord écrit de la personne |

Objectif propre, mode HDR activé, format horizontal pour la salle et la devanture.
