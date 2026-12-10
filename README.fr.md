# Fenêtre de train en hiver

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md)\
[简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md)\
[Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md)\
[Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

Touchez la vitre et un flocon pousse au point de contact. Le givre s’étend, les lumières de la gare se brouillent et la glace craque.

**[Essayer la v45](https://wow2658.github.io/winter-train-frost/?lang=fr)**

- [Essayer les 45 versions et les 4 prototypes](https://wow2658.github.io/winter-train-frost/play/?lang=fr)
- [Journal de développement de la v2 à la v46](#journal-de-développement)

![La fenêtre du train sur téléphone, appareil pliable, tablette et ordinateur](previews/winter-train-v39-responsive.png)

Faites glisser le doigt sur la vitre pour étendre le givre. La vitre reste gelée en passant de la **glace dépolie** à la **glace transparente**.

Quand le givre ralentit, le craquement s’apaise et laisse place au son plus discret des petites branches qui poussent au bord.

Pour l’essayer en local, téléchargez le dépôt et ouvrez [index.html](index.html) dans un navigateur. Les versions précédentes sont dans le [dossier versions](versions/).

## Journal de développement

Sélectionnez une image pour ouvrir la version correspondante de la fenêtre.

### v2–v7 · Premier givre et trois couches de glace

#### v2

[![Aperçu de v2](previews/readme/v2-before-and-after.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v2)

La première fenêtre voûtée et son givre, commencés dans le métro.

**[Essayer v2](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v2)**

[Lire les notes de développement en coréen](README.md#v2)

#### v3

[![Aperçu de v3](previews/window-frost-v3-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v3)

Le givre ne disparaît plus quand on touche pendant le dégel. Les branches poussent au point de contact.

**[Essayer v3](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v3)**

[Lire les notes de développement en coréen](README.md#v3)

#### v4

[![Aperçu de v4](previews/window-frost-v4-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v4)

La glace avance du cadre vers l’intérieur jusqu’à refermer la zone claire au centre.

**[Essayer v4](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v4)**

[Lire les notes de développement en coréen](README.md#v4)

#### v5

[![Aperçu de v5](previews/window-frost-v5-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v5)

La texture de glace en gros plan laisse voir la lune et la lumière chaude à travers la glace épaisse.

**[Essayer v5](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v5)**

[Lire les notes de développement en coréen](README.md#v5)

#### v6

[![Aperçu de v6](previews/window-frost-v6-growth.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v6)

Trois couches séparent les branches en croissance, la fine pellicule et la glace épaisse.

**[Essayer v6](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v6)**

[Lire les notes de développement en coréen](README.md#v6)

##### Essais entre la v6 et la v7

###### Essai des couches

[![Aperçu de Essai des couches](previews/window-frost-layer-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=layer-study)

Les branches et la fine pellicule se forment ensemble. La glace épaisse couvre les grandes ramifications latérales.

**[Essayer Essai des couches](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=layer-study)**

[Lire les notes de développement en coréen](README.md#3층-시안)

###### Essai de vitesse et de détails

[![Aperçu de Essai de vitesse et de détails](previews/window-frost-mid-study.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=mid-study)

Le givre s’étend plus vite et retrouve une partie des cristaux diagonaux et des détails près des lumières.

**[Essayer Essai de vitesse et de détails](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=mid-study)**

[Lire les notes de développement en coréen](README.md#속도디테일-중간-시안)

###### Essai du front de gel

[![Aperçu de Essai du front de gel](previews/window-frost-front-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=front-study)

La vitesse dépend de la direction. La fine pellicule apparaît à la base des branches au début de leur croissance.

**[Essayer Essai du front de gel](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=front-study)**

[Lire les notes de développement en coréen](README.md#결빙-전선-시안)

###### Essai de croissance simultanée

[![Aperçu de Essai de croissance simultanée](previews/window-frost-sync-first-frame.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=sync-study)

Les branches et la fine pellicule apparaissent sur la même image.

**[Essayer Essai de croissance simultanée](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=sync-study)**

[Lire les notes de développement en coréen](README.md#동시-시작-시안)

#### v7

[![Aperçu de v7](previews/winter-train-window-v7-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v7)

Une pellicule remplit les espaces. Chaque toucher crée une forme différente et la gare de montagne apparaît.

**[Essayer v7](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v7)**

[Lire les notes de développement en coréen](README.md#v7)

### v8–v16 · La fenêtre du train et un front continu

#### v8

[![Aperçu de v8](previews/winter-train-v7-v8-tap.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v8)

Les premières branches s’allongent et la pellicule initiale couvre plus de surface.

**[Essayer v8](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v8)**

[Lire les notes de développement en coréen](README.md#v8)

#### v9

[![Aperçu de v9](previews/winter-train-v8-v9-ice-film.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v9)

La pellicule perd sa forme carrée et dessine des courbes différentes entre les branches.

**[Essayer v9](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v9)**

[Lire les notes de développement en coréen](README.md#v9)

#### v10

[![Aperçu de v10](previews/winter-train-v10-film-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v10)

La lumière balaie une fois l’espace entre les branches et laisse une fine pellicule.

**[Essayer v10](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v10)**

[Lire les notes de développement en coréen](README.md#v10)

#### v11

[![Aperçu de v11](previews/winter-train-v11-brief-glow.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v11)

La lueur est dissociée de la pellicule pour s’éteindre avant elle.

**[Essayer v11](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v11)**

[Lire les notes de développement en coréen](README.md#v11)

#### v12

[![Aperçu de v12](previews/winter-train-v12-single-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v12)

La lueur est synchronisée. Deux secondes de suivi révèlent des branches tardives dans les cellules voisines.

**[Essayer v12](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v12)**

[Lire les notes de développement en coréen](README.md#v12)

#### v13

[![Aperçu de v13](previews/winter-train-v13-continuous-freeze.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v13)

Les pousses programmées dans les cellules voisines sont supprimées. Le premier toucher détermine la propagation.

**[Essayer v13](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v13)**

[Lire les notes de développement en coréen](README.md#v13)

#### v14

[![Aperçu de v14](previews/winter-train-v14-one-start.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v14)

Les deux départs apparents se rejoignent en un front de glace continu.

**[Essayer v14](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v14)**

[Lire les notes de développement en coréen](README.md#v14)

#### v15

[![Aperçu de v15](previews/winter-train-v15-frost-tips.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v15)

Quelques pointes fines et courtes dépassent du bord arrondi.

**[Essayer v15](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v15)**

[Lire les notes de développement en coréen](README.md#v15)

#### v16

[![Aperçu de v16](previews/winter-train-v16-connected-tips.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v16)

Des pointes plus longues et lumineuses et moins de pousses éloignées sont essayées. La comparaison ramène à la v15.

**[Essayer v16](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v16)**

[Lire les notes de développement en coréen](README.md#v16)

### v17–v25 · Surface, dégel et branches reliées

#### v17

[![Aperçu de v17](previews/winter-train-v15-v17-rough-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v17)

La forme de la v15 revient et la glace plus ancienne prend un grain sec et rugueux.

**[Essayer v17](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v17)**

[Lire les notes de développement en coréen](README.md#v17)

#### v18

[![Aperçu de v18](previews/winter-train-v18-balanced-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v18)

Le bord reste clair et l’intérieur devient rugueux, tout en laissant passer la lumière de la gare.

**[Essayer v18](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v18)**

[Lire les notes de développement en coréen](README.md#v18)

#### v19

[![Aperçu de v19](previews/winter-train-v19-thaw-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v19)

Le dégel ressemble moins à un retour en arrière, mais la glace semble encore s’estomper d’un coup.

**[Essayer v19](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v19)**

[Lire les notes de développement en coréen](README.md#v19)

#### v20

[![Aperçu de v20](previews/winter-train-v20-patch-thaw.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v20)

Le dégel commence à plusieurs endroits et la deuxième couche fine reste visible plus longtemps.

**[Essayer v20](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v20)**

[Lire les notes de développement en coréen](README.md#v20)

#### v21

[![Aperçu de v21](previews/winter-train-v21-pattern-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v21)

Les zones de dégel et le contour varient pour casser la répétition des diagonales.

**[Essayer v21](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v21)**

[Lire les notes de développement en coréen](README.md#v21)

#### v22

[![Aperçu de v22](previews/winter-train-v22-crystal-surface.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v22)

Une texture RVB combine plaques anguleuses et densité du givre pour varier la surface.

**[Essayer v22](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v22)**

[Lire les notes de développement en coréen](README.md#v22)

#### v23

[![Aperçu de v23](previews/winter-train-v23-growing-crystals.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v23)

Des cristaux poussent séparément et finissent par ressembler à de petits grains.

**[Essayer v23](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v23)**

[Lire les notes de développement en coréen](README.md#v23)

#### v24

[![Aperçu de v24](previews/winter-train-v24-connected-rime.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v24)

Le givre pousse désormais aux pointes et aux nœuds des branches existantes.

**[Essayer v24](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v24)**

[Lire les notes de développement en coréen](README.md#v24)

#### v25

[![Aperçu de v25](previews/winter-train-v25-edge-and-branches.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v25)

L’arrivée de la pellicule garde les pointes près du bord de la glace.

**[Essayer v25](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v25)**

[Lire les notes de développement en coréen](README.md#v25)

### v26–v33 · Réponse au toucher et aspects de la glace

#### v26

[![Aperçu de v26](previews/winter-train-v26-play-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v26)

Un sélecteur permet de comparer le gel partiel à la propagation continue.

**[Essayer v26](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v26)**

[Lire les notes de développement en coréen](README.md#v26)

#### v27

[![Aperçu de v27](previews/winter-train-v27-translucent-frost.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v27)

Les taches soudaines lors de touches proches sont corrigées. La glace s’étend puis progresse lentement.

**[Essayer v27](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v27)**

[Lire les notes de développement en coréen](README.md#v27)

#### v28

[![Aperçu de v28](previews/winter-train-v28-clear-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v28)

La gare et les arbres sont plus nets. Les jeunes branches blanches s’estompent en vieillissant.

**[Essayer v28](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v28)**

[Lire les notes de développement en coréen](README.md#v28)

#### v29

[![Aperçu de v29](previews/readme/winter-train-v29-growing-rim.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v29)

Les éclats dispersés forment un front irrégulier. Du givre apparaît à l’intérieur près des lumières.

**[Essayer v29](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v29)**

[Lire les notes de développement en coréen](README.md#v29)

#### v30

[![Aperçu de v30](previews/readme/winter-train-v30-frosted-transmission.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v30)

La glace épaisse diffuse davantage la lumière et change la vue derrière la vitre.

**[Essayer v30](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v30)**

[Lire les notes de développement en coréen](README.md#v30)

#### v31

[![Aperçu de v31](previews/winter-train-v31-lit-ice-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v31)

La lumière reste douce et les points brillants deviennent de fines crêtes continues.

**[Essayer v31](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v31)**

[Lire les notes de développement en coréen](README.md#v31)

#### v32

[![Aperçu de v32](previews/readme/winter-train-v32-growing-and-setting.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v32)

Le front brille en bleu. Le grain de la v22 se fixe peu après son passage.

**[Essayer v32](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v32)**

[Lire les notes de développement en coréen](README.md#v32)

#### v33

[![Aperçu de v33](previews/readme/winter-train-v33-branch-frost.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v33)

Les cristaux se fixent le long des branches et laissent de fines aiguilles et des encoches sur le bord.

**[Essayer v33](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v33)**

[Lire les notes de développement en coréen](README.md#v33)

### v34–v40 · Flocons et mise en page adaptative

#### v34

[![Aperçu de v34](previews/winter-train-v34-first-snowflake-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v34)

On voit mieux les cristaux se fixer et le premier flocon gagne de nouvelles ramifications.

**[Essayer v34](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v34)**

[Lire les notes de développement en coréen](README.md#v34)

#### v35

[![Aperçu de v35](previews/readme/winter-train-v35-snowflake-hold.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v35)

Le premier flocon reste lumineux plus longtemps et s’efface lentement.

**[Essayer v35](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v35)**

[Lire les notes de développement en coréen](README.md#v35)

#### v36

[![Aperçu de v36](previews/readme/winter-train-v36-snowflake-imprint.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v36)

Le premier flocon pousse de nœud en nœud et laisse une marque discrète en s’éteignant.

**[Essayer v36](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v36)**

[Lire les notes de développement en coréen](README.md#v36)

#### v37

[![Aperçu de v37](previews/readme/winter-train-v37-original-ice-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v37)

La texture originale en pleine résolution révèle les plaques de glace et leurs bords.

**[Essayer v37](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v37)**

[Lire les notes de développement en coréen](README.md#v37)

#### v38

[![Aperçu de v38](previews/winter-train-v38-mist-vs-clear.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v38)

On peut passer de la glace dépolie à la glace transparente sur la même vitre gelée.

**[Essayer v38](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v38)**

[Lire les notes de développement en coréen](README.md#v38)

#### v39

[![Aperçu de v39](previews/winter-train-v39-responsive.png)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v39)

Les commandes s’adaptent aux téléphones, pliables, tablettes et ordinateurs. La rotation conserve la glace.

**[Essayer v39](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v39)**

[Lire les notes de développement en coréen](README.md#v39)

#### v40

[![Aperçu de v40](previews/readme/winter-train-v40-late-edge-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v40)

Quand la propagation ralentit, de petites branches de givre poussent sur le bord.

**[Essayer v40](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v40)**

[Lire les notes de développement en coréen](README.md#v40)

### v41–v46 · Craquements de la glace

#### v41

[![Aperçu de v41](previews/readme/v41-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v41)

Le bord gagne de fines ramifications. Des sons accompagnent le toucher, la croissance, le gel et le dégel.

**[Essayer v41](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v41)**\
[Croissance du bord avec le son](previews/winter-train-v41-edge-with-sound.mp4)

[Lire les notes de développement en coréen](README.md#v41)

#### v42

[![Aperçu de v42](previews/readme/v42-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v42)

La croissance du bord utilise un craquement de glace tiré de la piste 09.

**[Essayer v42](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v42)**\
[Extrait du son original](previews/winter-train-v42-ice-track09-preview.wav)

[Lire les notes de développement en coréen](README.md#v42)

#### v43

[![Aperçu de v43](previews/readme/v43-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v43)

Le premier flocon et le bord tardif utilisent chacun six extraits du même enregistrement.

**[Essayer v43](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v43)**\
[Craquements du début et du bord](previews/winter-train-v43-ice-variations.wav)

[Lire les notes de développement en coréen](README.md#v43)

#### v44

[![Aperçu de v44](previews/readme/v44-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v44)

Les sons des touches rapprochées se chevauchent moins. Le silence pendant la croissance rappelle un bruit de pas.

**[Essayer v44](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v44)**\
[Touches isolées et rapprochées](previews/winter-train-v44-ice-rapid-clicks.wav)

[Lire les notes de développement en coréen](README.md#v44)

#### v45

[![Aperçu de v45](previews/readme/v45-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v45)

**Version retenue.** Le craquement accompagne le givre, puis laisse place à un son plus discret au bord.

**[Essayer v45](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v45)**\
[Son complet après un toucher](previews/winter-train-v45-freezing-growth.wav)

[Lire les notes de développement en coréen](README.md#v45)

#### v46

[![Aperçu de v46](previews/readme/v46-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v46)

Des craquements irréguliers s’espacent en ralentissant. Après comparaison, la v45 est retenue.

**[Essayer v46](https://wow2658.github.io/winter-train-frost/play/?lang=fr&v=v46)**\
[Comparaison audio · la v46 commence à 8,6 s](previews/winter-train-v45-v46-audio-comparison.wav)

[Lire les notes de développement en coréen](README.md#v46)

## Licence

Le code est publié sous [licence MIT](LICENSE). La [notice de crédits et d’utilisation](NOTICE.md) indique les sources et les conditions d’utilisation des images et des sons intégrés aux fichiers HTML.

## Crédits

- Les craquements utilisent des extraits montés de la piste 09 d’ALL SOUND EFFECT. [Vidéo de l’auteur](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [Dossier de téléchargement original](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- Le décor de la gare et les textures de glace ont été créés pendant le développement. [Décor et textures](assets/)
