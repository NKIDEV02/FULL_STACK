import { Column, ForeignKey, Table, Model, DataType, BelongsTo } from "sequelize-typescript";
import { post } from "./post";
import { tag } from "./tag";


@Table
export class postTag extends Model<postTag>{

    @ForeignKey(()=>post)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare postId?: number;

    
    @ForeignKey(()=>tag)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare tagId?: number;

    // add associations
    @BelongsTo(()=>post)
    declare post?: post;


    @BelongsTo(()=>tag)
    declare tag?: tag;
    
}