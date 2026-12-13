/* 액팅 소울 : 0 — assets.js  v0.13.1
   이미지 목록. 「자료실」(타이틀 화면)과 스토리·전투 연출이 이 목록을 씁니다.
   새 이미지를 넣을 때: img/<분류>/<id>.webp 로 저장하고 아래 해당 분류에 한 줄 추가하면 자료실에 나타납니다.
     chars   인물 (전신)          img/chars/
     unitas  감정의 우니타스 10명 (감정마다 2명) — 인물 이미지는 img/chars/, 팀 이미지는 img/unitas/
     weapons 무기 아티팩트        img/weapons/
     emblems 감정 문장 · 결정     img/emblems/
     logos   파레스 · 무기 문장   img/logos/
   demo:1 은 제 0막~2막 체험판에 나오는 것(자료실에서 「체험판 등장」 표시). */
(window.AS_VERSIONS=window.AS_VERSIONS||{})['assets.js']='0.13.1';
window.ASSETS={
  labels:{chars:'인물',unitas:'감정의 우니타스',weapons:'무기',emblems:'감정 문장 · 결정',logos:'문장'},
  // 팀 이름·감정 문장. 이름이 정해지면 아래 name 만 바꾸면 됩니다.
  teams:{anger:{name:'① 분노 (Anger)',em:'emblems/anger'},fear:{name:'② 두려움 (Fear)',em:'emblems/fear'},sorrow:{name:'③ 슬픔 (Sadness)',em:'emblems/sorrow'},joy:{name:'④ 기쁨 (Joy)',em:'emblems/joy'},pride:{name:'⑤ 교만 (Pride)',em:'emblems/pride'},leader:{name:'수장'},art:{name:'팀 이미지 · 인물 미지정'}},
  unitas:[
    // 수장 아우렌 (3가지 모습)
    {id:'auren',name:'아우렌 (Auren) · 수장',team:'leader',cat:'chars'},
    {id:'auren_battle',name:'아우렌 · 전투폼',team:'leader',cat:'chars'},
    {id:'auren_awaken',name:'아우렌 · 전투 각성폼',team:'leader',cat:'chars'},
    // 감정의 우니타스 — 10명 (감정마다 2명). 이 인원들만 등장한다. cat:'chars' = 인물 이미지(img/chars/)를 쓴다
    {id:'furor',name:'푸로르 (Furor) · 몰레스',team:'anger',cat:'chars',rank:'몰레스',demo:1},
    {id:'ira',name:'이라 (Ira) · 파레스',team:'anger',cat:'chars',rank:'파레스'},
    {id:'tibor',name:'티보르 (Tibor) · 파레스',team:'fear',cat:'chars',rank:'파레스'},
    {id:'metus',name:'매투스 (Metus) · 레비스',team:'fear',cat:'chars',rank:'레비스'},
    {id:'lugus',name:'루구스 (Lugus) · 몰레스',team:'sorrow',cat:'chars',rank:'몰레스'},
    {id:'tristitia',name:'트리스타티아 (Tristatia) · 파레스',team:'sorrow',cat:'chars',rank:'파레스'},
    {id:'exsultans',name:'액슐탄스 (Exsultans) · 몰레스',team:'joy',cat:'chars',rank:'몰레스'},
    {id:'ella',name:'엘라 (Ella) · 레비스',team:'joy',cat:'chars',rank:'레비스'},
    {id:'arrogant',name:'아르간트 (Argant) · 파레스',team:'pride',cat:'chars',rank:'파레스'},
    {id:'altus',name:'알투스 (Altus) · 레비스',team:'pride',cat:'chars',rank:'레비스'},
    // 팀 이미지 15장 — 10명 중 누구인지 아직 정해지지 않음 (img/unitas/)
    {id:'anger_1',name:'분노 팀 이미지 · 1',team:'art'},
    {id:'anger_2',name:'분노 팀 이미지 · 2',team:'art'},
    {id:'anger_3',name:'분노 팀 이미지 · 3',team:'art'},
    {id:'fear_1',name:'두려움 팀 이미지 · 1',team:'art'},
    {id:'fear_2',name:'두려움 팀 이미지 · 2',team:'art'},
    {id:'fear_3',name:'두려움 팀 이미지 · 3',team:'art'},
    {id:'sorrow_1',name:'슬픔 팀 이미지 · 1',team:'art'},
    {id:'sorrow_2',name:'슬픔 팀 이미지 · 2',team:'art'},
    {id:'sorrow_3',name:'슬픔 팀 이미지 · 3',team:'art'},
    {id:'joy_1',name:'기쁨 팀 이미지 · 1',team:'art'},
    {id:'joy_2',name:'기쁨 팀 이미지 · 2',team:'art'},
    {id:'joy_3',name:'기쁨 팀 이미지 · 3',team:'art'},
    {id:'pride_1',name:'교만 팀 이미지 · 1',team:'art'},
    {id:'pride_2',name:'교만 팀 이미지 · 2',team:'art'},
    {id:'pride_3',name:'교만 팀 이미지 · 3',team:'art'}
  ],
  chars:[
    {id:'agent_m',name:'이든 · 대행자 (남)',demo:1},
    {id:'agent_f',name:'이든 · 대행자 (여)',demo:1},
    {id:'auren',name:'아우렌 · 우니타스 수장'},
    {id:'auren_battle',name:'아우렌 · 전투폼'},
    {id:'auren_awaken',name:'아우렌 · 전투 각성폼'},
    {id:'nesis_traveler',name:'네시스 · 여행자',demo:1},
    {id:'nesis_executor',name:'네시스 · 집행자',demo:1},
    {id:'sensus',name:'센수스',demo:1},
    {id:'sentia',name:'센티아',demo:1},
    {id:'kardo',name:'카르도',demo:1},
    {id:'teror',name:'테로르',demo:1},
    {id:'phobia',name:'포비아',demo:1},
    {id:'furor',name:'푸로르',demo:1},
        {id:'letia',name:'레티아'},
    {id:'lecto',name:'렉토'},
    {id:'lugus',name:'루구스'},
    {id:'luminas',name:'루미나스'},
    {id:'lyra',name:'리라'},
    {id:'majes',name:'마제스'},
    {id:'metus',name:'매투스'},
    {id:'miserus',name:'미세루스'},
    {id:'ventus',name:'벤투스'},
    {id:'sevitus',name:'세비투스'},
    {id:'super',name:'슈페르'},
    {id:'stilla',name:'스틸라'},
    {id:'arrogant',name:'아르간트'},
    {id:'altus',name:'알투스'},
    {id:'exsultans',name:'액슐탄스'},
    {id:'ethos',name:'에토스'},
    {id:'epitaph',name:'에피타프'},
    {id:'exodus',name:'엑소더스'},
    {id:'ella',name:'엘라'},
    {id:'elegia',name:'엘레기아'},
    {id:'ignis',name:'이그니스'},
    {id:'ira',name:'이라'},
    {id:'eruptio',name:'이럽디오'},
    {id:'index',name:'인덱스'},
    {id:'gelida',name:'젤리다'},
    {id:'jubilo',name:'쥬빌로'},
    {id:'claustrum',name:'클라우스룸'},
    {id:'tremor',name:'트레모르'},
    {id:'tristitia',name:'트리스타티아'},
    {id:'tibor',name:'티보르'},
    {id:'pyros',name:'피로스'}
  ],
  weapons:[
    {id:'unknown_holy',name:'루미나스 (추정)'},
    {id:'unknown_jade',name:'벤투스 (추정)'},
    {id:'unknown_crimson',name:'이그니스 (추정)'},
    {id:'unknown_frost',name:'젤리다 (추정)'},
    {id:'unknown_fist',name:'주먹 장식 흑도 (이름 확인 필요)'},
    {id:'unknown_violet',name:'테로르 (추정)',demo:1},
    {id:'voidshade_great',name:'공허의 파편 · 보이드셰이드 (대검)',demo:1},
    {id:'voidshade_sword',name:'공허의 파편 · 보이드셰이드 (직검)',demo:1},
    {id:'sensus',name:'센수스',demo:1},
    {id:'sentia',name:'센티아',demo:1},
    {id:'furor',name:'푸로르',demo:1},
    {id:'anabiosi',name:'아나비오시'},
    {id:'arrogant',name:'아르간트'},
    {id:'arche',name:'아르케'},
    {id:'exsultans',name:'액슐탄스'},
    {id:'ira',name:'이라'},
    {id:'eruptio',name:'이럽디오'},
    {id:'tristitia',name:'트리스타티아'},
    {id:'tibor',name:'티보르'}
  ],
  emblems:[
    {id:'void_crystal',name:'공허의 결정',demo:1},
    {id:'fear',name:'두려움',demo:1},
    {id:'fear_crystal',name:'두려움의 결정',demo:1},
    {id:'anger',name:'분노',demo:1},
    {id:'anger_crystal',name:'분노의 결정',demo:1},
    {id:'absorb',name:'흡융',demo:1},
    {id:'pride',name:'교만'},
    {id:'pride_crystal',name:'교만의 결정'},
    {id:'joy',name:'기쁨'},
    {id:'joy_crystal',name:'기쁨의 결정'},
    {id:'sorrow',name:'슬픔'},
    {id:'sorrow_crystal',name:'슬픔의 결정'}
  ],
  logos:[
    {id:'voidshard',name:'공허의 파편',demo:1},
    {id:'sensus',name:'센수스',demo:1},
    {id:'sentia',name:'센티아',demo:1},
    {id:'anabiosi',name:'아나비오시'},
    {id:'arche',name:'아르케'},
    {id:'eruptio',name:'이럽디오'},
    {id:'claustrum',name:'클라우스룸'}
  ]
};
window.ASSETS.src=(cat,id)=>'img/'+cat+'/'+id+'.webp';
