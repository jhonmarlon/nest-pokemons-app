import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PokeResponse } from './interfaces/poke-response.interface';
import { Pokemon } from 'src/pokemon/entities/pokemon.entity';
import { AxiosAdapter } from 'src/common/adapters/axios.adapter';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,
    private httpService: AxiosAdapter,
  ) {}

  async executeSeeed() {
    await this.pokemonModel.deleteMany({}).exec();

    const data = await this.httpService.get<PokeResponse>(
      'https://pokeapi.co/api/v2/pokemon?limit=650',
    );

    // ------------- FORMAS DE INSERTAR DATOS -------------

    // ------------- FORMA 1 -------------
    /*const insertPromisesArray = data.results.map(async ({ name, url }) => {
      const segments = url.split('/');
      const no = +segments[segments.length - 2];

      await this.pokemonModel.create({
        no,
        name,
      });
    });
    await Promise.all(insertPromisesArray);*/

    // ------------ FORMA 2 -------------
    /*const insertPromisesArray: Promise<Pokemon>[] = [];
    data.results.forEach(({ name, url }) => {
      const segments = url.split('/');
      const no = +segments[segments.length - 2];

      insertPromisesArray.push(this.pokemonModel.create({ no, name }));
    });
    await Promise.all(insertPromisesArray);*/

    // ------------- FORMA 3 -------------
    const pokemonToiInsert: { name: string; no: number }[] = [];
    data.results.forEach(({ name, url }) => {
      const segments = url.split('/');
      const no = +segments[segments.length - 2];

      pokemonToiInsert.push({ name, no });
    });
    await this.pokemonModel.insertMany(pokemonToiInsert);

    return {
      message: 'Seed executed',
    };
  }
}
