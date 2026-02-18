import { MenuItem, Location, GalleryImage } from './types';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Hyderabadi Dum Chicken Biryani',
    description: 'Marinated tender chicken pieces layered with long-grain basmati rice, infused with saffron milk, caramelized onions, and our secret blend of 24 whole spices.',
    price: 18.99,
    originalPrice: 22.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC77P3BRI3L2H3oFLKNvnLnFD9YcPHYZiA6Qg2BxjC1xXTHYH6rmRi2cHZTLb53Ccd6zEZpc8-nXTrlb2x_HorPeH2CaeuVI--4iertDDI1XTqSNe3lhu-rVT87HxnYNAT5EaojDTDJcbskJUXy0ESs16C6bSf8Xq5sP79-_2w9j6jjtdzlkExdKozozhnGn4Digwtu1wU0S4QBrb0oSKSTvOYYSBkvIeoRVrZwlBkeFRtbXHRIpO-2w8HA4koax9J1oaZSlOyuBzI',
    category: 'biryani',
    type: 'non-veg',
    isBestseller: true,
    isSpicy: true,
    calories: 650,
    prepTime: '25 mins',
    serves: '1-2 People'
  },
  {
    id: '2',
    name: 'Murgh Malai Tikka',
    description: 'Creamy chicken kababs marinated in ginger, garlic, green coriander, and cheese.',
    price: 12.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUbCf_5vJGfjECTBowsx0IcQWNafyk19qsUNk7z5FkFQzHIpHtyIHJJR_TzFVhXvibhR1rX8QMqaqPS7YZYja_09V6wriINSTq4e-H0i18n5VAlIh-QQmxUdiXBbAZk8FHwoNKXQrffEqE5jiJy-XaKAVLtf6fV6Rz1l_s0QJXsEigGtyManfSbiUhQ88sVV9aMuu8IUDQgQ-m1enjR2cxeTGT3tq_YxUYW5K8V8X7_rfrDTrMoXUMrld-UA0o99laYtrl-UIeiZQ',
    category: 'starters',
    type: 'non-veg'
  },
  {
    id: '3',
    name: 'Paneer Tikka Shashlik',
    description: 'Cottage cheese cubes marinated in spiced yogurt and grilled to perfection.',
    price: 10.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTqNIL2y9-tqixa9Z78sfE_nChZJ0mWnPogk-Lywa2JAOt4foCc0zQ88uea6EGaf5uZrBI5s2Agej-uaXRcsk7jP5eoAhEyXjiMfQyEKswF2KVdfVSXG3hgoluWsY_VPGAsX3w3EOg0WopZ52i2q9mkRMCVk9sCiMVvFaW4DdI9BOtSg7gojnXgqNYbPDySA1mdXriNQqL-YJao0x4U7Hgdj9A6nJe8dGNTFPI23b08l2WroSRjSeOFPnGDBGe22Qa9lXAPfHr-k0',
    category: 'starters',
    type: 'veg'
  },
  {
    id: '4',
    name: 'Mutton Seekh Kabab',
    description: 'Minced mutton mixed with exotic spices, skewered and cooked in a tandoor.',
    price: 14.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChWJ1T2N8T_4Y0z7MDuDblyR4wGuD--FaO7ZLsolBa3DrSVffoHGNThfOjS-wVoVeDUCqiLTBpzLn3Hvl_ughzWLUAuZEyGoYDRKoBK11sHb1keFKgZOzC-4EAM9yLa75RD6wujko6t6SPcN4m7a5y0YLcor0HU3C9VtD9cStzx2jUclQ2Uv60PuuRBenxZVxsecHRAna2EcujXMlvxh6d44nCZf6mEO055BgolW8PZHV9b2SS-BBaY2sb0GI-owU-MYU-9omZSlo',
    category: 'starters',
    type: 'non-veg'
  },
  {
    id: '5',
    name: 'Lucknowi Mutton Biryani',
    description: 'A mild, aromatic biryani from the city of Nawabs. Cooked in Yakhni stock.',
    price: 21.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoeNw3S2T_-lnfgkBr27YTo7CbWVPd15y5QBslzkm4-_vlSQt4Jadn7E_O5QPAUs-EUo4OpYia6pqun4kWJO5oL6nAX2QO7a2XUXtIL7h352KWES4UR1Hr38sZVRdqe_A4S2n-UD_5pW0PzMXT9v_Hni4tFqalUqvtIlxwgBbWHaounGAMXlkBPXNiLPnd7mJ7dAVyOt_SnMNb6jgrYMqX_6LjvOk7IUiINJKCSfO2sNt676syD1SnMmhhwPX6MycwJHrz7LFb6j0',
    category: 'biryani',
    type: 'non-veg'
  },
  {
    id: '6',
    name: 'Subz Dum Biryani',
    description: 'Assorted garden vegetables layered with aromatic rice and brown onions.',
    price: 15.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5Rh4RsV-ltuaYv0Yg1AbnzYzX5UpiKW4RBfcKq6qtH5Pmy1HrcNu8DdNL7xE52bFl0BZWoS0C1xaeGvBhUOMTUNJZYYcHkj-33IRLVqji7NUnkynCWmVuUcvy8dwoFVT9YXjw8awfYvTDfQqFiuWdBDfioP82CxLgPThm4kS_apy6TdeC_SuO4P-fQvtOca653KsDhj0U-WltO7tEs27g3zs9Nc8Yh6vqDpsHxsDao_6qkANSCl3e-Fcmf9TRYzlFFi-K6pcs334',
    category: 'biryani',
    type: 'veg'
  },
  {
    id: '7',
    name: 'Mirchi Ka Salan',
    description: 'Spicy chili and peanut curry.',
    price: 4.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1FTWG7IYIvaB3QYf-O5LbCFS-NeD_v5KX3QnZ7KKFO2WYJj6qhbgF_yHDnnVuO9E9LTWYSX-P_IHn9WyzV7-BOP7RRbZ4JFqBeWHys01zMKRm1DoUaN8l6bqfQjWxBdsve4Y62W9Gwd2buecVUeVDHDD6pyrouvO5nO7YDV6D0qcE4FCa65FgHQtPJjPKhy1rjC7Cv4kmkYK1B_c7c3Ga8W9o3N1-l_1LM8jpF-L1A5_wQtp5KE86dNaBkrMSGkm-C_7I8thvTAA',
    category: 'sides',
    type: 'veg'
  },
  {
    id: '8',
    name: 'Butter Naan',
    description: 'Soft, fluffy Indian bread.',
    price: 2.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYaJd3biovKc4m6FnuoGNozTJX49DDT2zORITAczfmGAtw3px8-nY16GymCYI4PXSMsnlPeFFG-Q4NY48T7IXwUEpTceHZ_WAw-ySARsdRumXwVbv3nAFLHdrEhnUnuvq3gymDmSY0BEpZ0RHouVOj2Fim4DbAfU5IsNdefZ1aKDfB4-ld83ph3yPmQ8L_OmIEdZVDXWZHlns1bjdxMgifYvcrc2JgGQTBwwEWRXy5WghgSbt-kr45nEzHZHNdz7AVQFiCo4V84Bc',
    category: 'sides',
    type: 'veg'
  },
  {
    id: '9',
    name: 'Gulab Jamun',
    description: 'Milk solids soaked in rose sugar syrup.',
    price: 5.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQqleBZUWRPUhvzxTDUqeNiAOqa2HKebiEfZsCpUBHDMBOdCBOc8UgnlD1oYxTprdnIgTFOJzc-Tf1MuGIdmkb9bjMwzfbuXJ4_tY2IY9ymz7bd9jrXiD6nX3HV2_VlEYBWYSrt4YuQLhaJfsdHnnz_aUvapjh1ZCj7xgJae6paJiT0LFl5dHJLX7YvH6SknzlMEN6RUTUiZkHsdV3PDy17V0CsOIhL6Xzn-G57c6rvmXcBEwUEjmi3TYsVptvDkEvxBemEDGONWA',
    category: 'desserts',
    type: 'veg'
  },
  {
    id: '10',
    name: 'Rasmalai',
    description: 'Cottage cheese balls in saffron milk.',
    price: 6.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRo5YhMTsW4PYCGwJKBT-ExNqcN6Rv4f4lpk2LLQWenZhsl00zcb6iWoSnTuE64OOA85eiNcHZQZ2nSGOZxLVyS1WaawGhyW0R3fPOqr-VBvZyRo7yaeExzPX74bD8C-D89bkhwVk9nts8uXx2NNsNeElM4m6giKc5u2x4EUs01slRDmMaguO6Sb-ouTvA-XovVCns7Rzd9rVt8G7rHLfkaXKHRYdzSyjabpUqh45s2yLucPDrcXj7AXAe-GbZmt6f5jovEsWwO1I',
    category: 'desserts',
    type: 'veg'
  }
];

export const locations: Location[] = [
  {
    id: '1',
    name: 'Downtown Heritage',
    address: '124 Culinary Avenue, Historic District, City Center, 54000',
    phone: '+1 (555) 123-4567',
    hours: {
      monThu: '11:00 AM - 10:00 PM',
      friSun: '11:00 AM - 11:30 PM'
    },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBY5fNJYpEh7f8QQUkqZgP1XRRNyZvkH-xx5qAUPWpAXvsAQ2k2JthTRy_0XCsVYekNGmptEdYRA4bg9j-_XOYWj6aniC_iVu907pD-RittxFTRbOl8k5OwoukNvUKXpQCaBc37FUs4tzcw2ecZfSoF-aNt4nyhTVik1BgOMSVFKT5Enh6cx7u0IWbIFP3L5MJbzgHdYyZOk2zdA0VqmcYKhGd8J_3mnq9lQl-yyY2jLVKHhc5862O5cDDlAdRLmPC30HzrU5i0Rj8',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1622646636834!5m2!1sen!2sus',
    features: ['Flagship'],
    isFlagship: true
  },
  {
    id: '2',
    name: 'Westside Garden',
    address: '88 Green Plaza, West Avenue, Suburban District, 54200',
    phone: '+1 (555) 987-6543',
    hours: {
      daily: '10:00 AM - 10:00 PM',
      special: 'Breakfast served until 12PM'
    },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeovRjbXHn2FF4QL9w2kvIwHmBaADOYufuHG9t3saEsQuVEu5MS93xCPnrGmCzX17CNA6ylLAkEjIvfT3DohdFb3yrJNOqpzJktPezyLl0ojsxUT0Xok2atEBL-mD0lf7J47LWI36P4Np2meGzMOzTJv-wSXZX2OoThkmZDSV7icezKsEKEz0TxUuA6veLO1tSNeu026cBkOjXNmExKUOlBz-NFM2pzGPp_DRuHuNCxSSuWU_RRwJBhCAt7xTHIkgf1OcVdjb7iZI',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24177.126584285746!2d-74.00845354026338!3d40.75549886348616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259af33d11d55%3A0xc3f5cce716493729!2sHudson%20Yards!5e0!3m2!1sen!2sus!4v1622646736284!5m2!1sen!2sus',
    features: ['Outdoor Seating'],
    hasOutdoor: true
  },
  {
    id: '3',
    name: 'Marina Bay',
    address: '45 Ocean Drive, The Boardwalk, Marina District, 54500',
    phone: '+1 (555) 246-8101',
    hours: {
      daily: '12:00 PM - 12:00 AM',
      special: 'Live Music on weekends'
    },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXM5Gj_LSNMsFyrb2D9kKnxzOx0HT7XVXbeCCd3g-97WtHPxQlDf37vrYerkfVYh2ORgV_2N8S-w1fIaJmHHwTbacGH-pYW766NXHjAXX9StB90ZPNSffusViUV8IXFUIv8Np_s-WTRgOT8HnHG9nxaM3LHDKxu4ZYfC2913G1Cgh6C5EveMq5xqMT9azpS9JlPyOWOriCU6d9wIfWZvSn1BJzFsdQd85TQgWIWkjubXwjXP3zuW0CLQZoM4Yy0bBkLDETMJdkjjs',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.5422849503417!2d-74.01524268482613!3d40.70617697933256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a165bedccab%3A0x2cb2ddf003b5ae01!2sBattery%20Park!5e0!3m2!1sen!2sus!4v1622646835234!5m2!1sen!2sus',
    features: ['Sea View'],
    hasSeaView: true
  }
];

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-D-JrPV7WhlIAkAc7t-pXHeQ7Dty3hXSGoQ6BzECfGlelYl8gSxuOxOc01xVZnVhGLeiy_A6rwHEPn4UPHDLHxdNoM0UPdYvuFHwOTnRBPnJLstLemJ52GyAVKB3dx6R8slEvA_OBvey9uq4UQNImWxTq8KxnVPCvWU1CKLjHTUIBlbdGWgColiJQfnnCLINKBe_2jsKVnzXKJ4qyCH8yiv9mnZHeMZAyLvzPsHbvk4var_cxcg9w4pdE8J489KIV6eiZ0saFqaY',
    alt: 'Restaurant Interior',
    title: 'Cozy Ambience'
  },
  {
    id: '2',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrZPK8CRiPkZdWRmohQgkfUmEw6YVZz5GBxzSxp3P9q0DROf721IhtjoSgUsDyEPk40pFxC4w8vCIZFxLJ701sZy5tYpcaRuthKK8Ly8L2ARyL1QxYqAOfwfGe1EphF8PzdYQKlbJW5YRqQ9yiziOfsgh8z4tMxeUNT_Xti2ALP3f34SmdBttqQacoIjCYvg5gz5naVuyxrCn5U9PXKOD-Y1Pq4JuQdfY6u2SUHa8bCyFUNQtJm8UIiLeXvj8BaJLBoArOuv3_5xk',
    alt: 'Signature Platter',
    title: 'Signature Platter'
  },
  {
    id: '3',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBslXb2_1jE4b2rwCy_u-r9Fm4hakhnhM1sGv9k88BP-_3PCuBczUyTxCwkUTNpHP91WKU8EsK-9hB7aXXuBW5Xfua-g5o3r4hZcIhVIeSnfQ6m6XyfwtZKTMpGhE68qi7baD8uy7w1baWtEMskJkfGQXoAT4zlFfIIIzbEfMjEIrHLA_17jk7p4ymjcQlk5Mf1heESsxNYToXOz9ShhJcXSaeZV9HvoI-N0uFWmYjyFPxAUyOuDAdtdn939pZ9Y44gre_1YB1jm7g',
    alt: 'Chicken Fry',
    title: 'Crispy Starters'
  },
  {
    id: '4',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCfELjp0Cg9zQPjzJk-VI4D6oy3rY5O7QS3hS_Nf7cmgx_o_OMWQ20bvNkRONjcTWNOhJng9wwkWwbeOxQ_I2Kt59CCfosfgggzuiL62ntmCBlJZNpO5pUgcTfWbUh_bnv4uh65gpQdMYxb4yWfbmNo1PmSHA48J96fRsVTK8m1j80foxA6PRk0ZlfwQr7h0hPNMl9jVlbUJjB5K6djEgrBOJ7qvsUD7WN0B1vZnLrznOxBY_CTssOLjNRUG0pv73ForskrNsHqz4',
    alt: 'Raita and Salad',
    title: 'Fresh Sides'
  }
];