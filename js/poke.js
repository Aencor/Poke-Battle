$(document).ready(function () {
	// Definir Variables
	var pokemonBaseHp = 100;
	var pokemonBaseAtk = 10;
	var pokemonBaseDef = 10;
	var pokemonBaseSpAtk = 10;
	var pokemonBaseSpDef = 10;
	var pokemonBaseSpeed = 10;
	var pokemonType = 'fire';
	var attackType = ['fire', 'water', 'normal'];

	function calcularVentaja(tipo1, tipo2) {
		if (tipo1 === 'fire' && tipo2 === 'grass') {
			return 2;
		}
		else if (tipo1 === 'fire' && tipo2 === 'water') {
			return 0.5;
		}
		else if (tipo1 === 'water' && tipo2 === 'fire') {
			return 2;
		}
		else if (tipo1 === 'water' && tipo2 === 'grass') {
			return 0.5;
		}
		else if (tipo1 === 'grass' && tipo2 === 'fire') {
			return 0.5;
		}
		else if (tipo1 === 'grass' && tipo2 === 'water') {
			return 2;
		}
		else {
			return 1;
		}
	}


	// Charmander Variables
	var charmander = $('#charmander');
	var charmanderLvl = $('.charmander-lvl').data('lvl');
	var vidaCharmander = pokemonBaseHp + (charmanderLvl * 60);

	$('.charmander-img').on('click', function () {
		alert('Charmander');
	});
	$('.hp-charmander').val(vidaCharmander);

	var charmanderAtk = $('.charmander-lvl').data('atk') + (charmanderLvl * 5);
	var charmanderDef = $('.charmander-lvl').data('def') + (charmanderLvl * 5);
	var charmanderSpAtk = $('.charmander-lvl').data('spatk') + (charmanderLvl * 5);
	var charmanderSpDef = $('.charmander-lvl').data('spdef') + (charmanderLvl * 5);
	var charmanderSpeed = $('.charmander-lvl').data('speed') + (charmanderLvl * 5);
	var charmanderType = $('.charmander-lvl').data('type');

	// Charmander Attacks
	var charmanderAttacks = [
		{
			name: 'Flama',
			damage: 15,
			attackType: attackType[0]
		},
		{
			name: 'Lanzallamas',
			damage: 33,
			attackType: attackType[0]
		},
		{
			name: 'Cabezazo',
			damage: 10,
			attackType: attackType[2]
		}
	];

	charmanderAttacks.forEach(function (attack) {
		$('#ataque-char').append('<option data-type="' + attack.attackType + '" value="' + attack.damage + '">' + attack.name + '</option>');
	});

	console.log('Charmander Lvl: ' + charmanderLvl);
	console.log('Vida Charmander: ' + vidaCharmander);
	console.log('Ataque Charmander: ' + charmanderAtk);
	console.log('Defensa Charmander: ' + charmanderDef);
	console.log('SpAtk Charmander: ' + charmanderSpAtk);
	console.log('SpDef Charmander: ' + charmanderSpDef);
	console.log('Speed Charmander: ' + charmanderSpeed);
	console.log('Type Charmander: ' + charmanderType);
	console.log('Charmander')


	// Squirtle Variables
	var squirtle = $('#squirtle');
	var squirtleLvl = $('.squirtle-lvl').data('lvl');
	var vidaSquirtle = pokemonBaseHp + (squirtleLvl * 50);

	$('.pokemon.squirtle').on('click', function () {
		alert('Squirtle');
	});
	$('.hp-squirtle').val(vidaSquirtle);

	$('.hp-squirtle').val(vidaSquirtle);

	var squirtleAtk = $('.squirtle-lvl').data('atk') + (squirtleLvl * 5);
	var squirtleDef = $('.squirtle-lvl').data('def') + (squirtleLvl * 5);
	var squirtleSpAtk = $('.squirtle-lvl').data('spatk') + (squirtleLvl * 5);
	var squirtleSpDef = $('.squirtle-lvl').data('spdef') + (squirtleLvl * 5);
	var squirtleSpeed = $('.squirtle-lvl').data('speed') + (squirtleLvl * 5);
	var squirtleType = $('.squirtle-lvl').data('type');

	console.log('Squirtle Lvl: ' + squirtleLvl);
	console.log('Vida Squirtle: ' + vidaSquirtle);
	console.log('Ataque Squirtle: ' + squirtleAtk);
	console.log('Defensa Squirtle: ' + squirtleDef);
	console.log('SpAtk Squirtle: ' + squirtleSpAtk);
	console.log('SpDef Squirtle: ' + squirtleSpDef);
	console.log('Speed Squirtle: ' + squirtleSpeed);
	console.log('Type Squirtle: ' + squirtleType);

	// Squirtle Attacks
	var squirtleAttacks = [
		{
			name: 'Burbuja',
			damage: 10,
			attackType: attackType[1]
		},
		{
			name: 'Hidrobomba',
			damage: 40,
			attackType: attackType[1]
		},
		{
			name: 'Cabezazo',
			damage: 10,
			attackType: attackType[2]
		}
	];

	squirtleAttacks.forEach(function (attack) {
		$('#ataque-squir').append('<option data-type="' + attack.attackType + '" value="' + attack.damage + '">' + attack.name + '</option>');
	});

	/* Multiplicadores de Ataque
	var multiplicadorAtaque1 = calcularVentaja(charmanderType, squirtleType);
	var multiplicadorAtaque2 = calcularVentaja(squirtleType, charmanderType);

	console.log('Multiplicador Ataque 1: ' + multiplicadorAtaque1);
	console.log('Multiplicador Ataque 2: ' + multiplicadorAtaque2);
	*/

	//Multiplicador de Ataque
	var multiplicadorAtaque1 = calcularVentaja(charmanderAttacks[0].attackType, squirtleType);
	var multiplicadorAtaque2 = calcularVentaja(squirtleAttacks[0].attackType, charmanderType);


	// Set peleas

	// Obtener Ataque de charmander al cambiar de ataque
	$('#ataque-char').change(function () {
		var atkCharmanderType = $(this).find('option:selected').data('type');
		$(this).attr('data-type', atkCharmanderType);
		console.log('Ataque Charmander: ' + atkCharmanderType);
	});

	// Obtener ataque de charmander al iniciar
	$('#ataque-char').trigger('change');

	// Ataque de Charmander
	charmander.submit(function () {
		event.preventDefault();
		// Obtener la vida de Squirtle
		var vidaSquirtle = $('.hp-squirtle').val();
		console.log('Vida Squirtle: ' + parseFloat(vidaSquirtle));
		var vidaRestanteSquirtle = parseFloat(vidaSquirtle);


		var atkCharmander = $('#ataque-char').val();
		console.log('Ataque Charmander: ' + parseFloat(atkCharmander));
		var atkUsado = parseFloat(atkCharmander) * parseFloat(multiplicadorAtaque1);
		var atkFinal = atkUsado * (.05 * charmanderAtk);
		var atkType = $('#ataque-char').data('type');
		console.log('Ataque Usado: ' + atkUsado);
		// Atacar
		var imagenPoke = $('.poke-imgs-char');
		var dano = atkFinal / parseFloat(0.1 * squirtleDef);
		var ataque = vidaRestanteSquirtle - dano;
		console.log('Daño: ' + dano);
		console.log('Ataque: ' + ataque);
		console.log('Multiplicador de Ataque: ' + calcularVentaja(atkType, squirtleType));
		// Cambiar imagen
		imagenPoke.toggleClass('img-ataque');

		$('.hp-squirtle').val(ataque);
		setTimeout(function () {
			imagenPoke.toggleClass('img-ataque')
		}, 2000);
		// Deshabilitar ataque
		$('.attack-btn-charmander').attr('disabled', 'disabled');
		// Habilitar ataque
		$('.attack-btn-squirtle').removeAttr('disabled');

		if ($('.hp-squirtle').val() <= 0) {
			squirtle.hide();
			alert('Charmander Gana');
		}
	});

	// Obtener Ataque de Squirtle al cambiar de ataque
	$('#ataque-squir').change(function () {
		var atkSquirtleType = $(this).find('option:selected').data('type');
		$(this).attr('data-type', atkSquirtleType);

		console.log('Ataque Squirtle: ' + atkSquirtleType);
	});

	// Obtener ataque de squirtle al iniciar
	$('#ataque-squir').trigger('change');

	// Ataque de Squirtle
	squirtle.submit(function () {
		event.preventDefault();
		// Obtener la vida de Squirtle
		var vidaCharmander = $('.hp-charmander').val();
		// console.log(parseInt(vidaCharmander));
		var vidaRestanteCharmander = parseFloat(vidaCharmander);

		// Obtener Ataque de charmander
		var atkSquirtle = $('#ataque-squir').val();
		// 		console.log(parseInt(atkCharmander));
		var atkUsado = parseFloat(atkSquirtle)
		var atkFinal = atkUsado * (.05 * squirtleAtk);
		var atkType = $('#ataque-squir').data('type');
		// Atacar
		var imagenPoke = $('.poke-imgs-squirtle');
		var dano = atkFinal / parseFloat(0.1 * charmanderDef);
		var ataque = vidaRestanteCharmander - dano;
		console.log('Dano: ' + dano);
		console.log('Vida Restante: ' + ataque);
		console.log('Multiplicador de Ataque: ' + calcularVentaja(atkType, charmanderType));
		// Cambiar imagen
		imagenPoke.toggleClass('img-ataque');

		$('.hp-charmander').val(ataque);
		setTimeout(function () {
			imagenPoke.toggleClass('img-ataque')
		}, 2000);
		// Deshabilitar Ataque
		$('.attack-btn-squirtle').attr('disabled', 'disabled');
		// Habilitar Ataque
		$('.attack-btn-charmander').removeAttr('disabled');


		if ($('.hp-charmander').val() <= 0) {
			charmander.hide();
			alert('Squirtle Gana');
		}
	});

});