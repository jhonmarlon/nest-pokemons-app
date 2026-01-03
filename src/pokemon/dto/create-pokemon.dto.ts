import { IsInt, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreatePokemonDto {
  // is Int, is Positive, min 1
  @IsInt()
  @IsPositive()
  @Min(1)
  no: number;

  // is String, MinLngth 1
  @IsString()
  @MinLength(1, { message: `Name must be at least 1 character long` })
  name: string;
}
